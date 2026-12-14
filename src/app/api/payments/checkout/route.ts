import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { createServiceClient } from "@/lib/supabase/server";
import { ensureSupabaseConfigured, getCartaByIdForEdit, recordEvent } from "@/lib/letters/service";
import { getPlanById, getPlanPriceCents, getAppUrl } from "@/lib/payments/config";
import {
  getInternationalProvider,
  getDefaultCurrency,
  isWompiConfigured,
  wompiProvider,
} from "@/lib/payments";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { buildCartaLinks, renderCartaReadyEmail, renderPaymentStartedEmail, sendEmail } from "@/lib/email/brevo";
import { isTestPlanEnabled, type PriceCurrency } from "@/config/pricing";
import type { LetterDraft } from "@/lib/letter/types";

function getToken(request: Request) {
  const auth = request.headers.get("authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) return auth.slice(7).trim();
  return null;
}

function maskEmail(email: string) {
  const [user, domain] = email.split("@");
  if (!domain) return "***";
  return `${user.slice(0, 2)}***@${domain}`;
}

export async function POST(request: Request) {
  try {
    ensureSupabaseConfigured();
    const ip = getClientIp(request);
    const rl = rateLimit({ key: `checkout:${ip}`, limit: 12, windowMs: 10 * 60 * 1000 });
    if (!rl.ok) return rateLimitResponse(rl.resetAt);

    const token = getToken(request);
    if (!token) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

    const body = (await request.json()) as {
      cartaId?: string;
      planId?: string;
      email?: string;
      currency?: string;
    };
    const cartaId = body.cartaId;
    const planId = body.planId;
    const email = (body.email || "").trim().toLowerCase();
    const requestedCurrency = (body.currency || "").toUpperCase();
    const currency: PriceCurrency =
      requestedCurrency === "COP" || requestedCurrency === "USD"
        ? requestedCurrency
        : getDefaultCurrency(request);

    if (!cartaId || !planId) {
      return NextResponse.json({ error: "Faltan datos." }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Ingresa un correo válido." }, { status: 400 });
    }

    const plan = getPlanById(planId);
    if (!plan || (planId !== "esencial" && planId !== "especial" && planId !== "prueba")) {
      return NextResponse.json({ error: "Plan inválido." }, { status: 400 });
    }
    if (planId === "prueba" && !isTestPlanEnabled()) {
      return NextResponse.json({ error: "El plan de prueba no está disponible." }, { status: 403 });
    }

    const carta = await getCartaByIdForEdit(cartaId, token);
    if (!carta) return NextResponse.json({ error: "No autorizado." }, { status: 401 });
    if (carta.estado === "pagada" && planId !== "prueba") {
      return NextResponse.json({ error: "Esta carta ya está pagada." }, { status: 409 });
    }
    if (carta.estado === "bloqueada") {
      return NextResponse.json({ error: "Esta carta está bloqueada." }, { status: 403 });
    }

    const draftPhotos = Array.isArray((carta.contenido as { photos?: unknown[] } | null)?.photos)
      ? ((carta.contenido as { photos?: unknown[] }).photos as unknown[])
      : [];
    if (draftPhotos.length > plan.photoLimit) {
      return NextResponse.json(
        { error: `Tu carta tiene ${draftPhotos.length} fotos y el plan ${plan.name} permite máximo ${plan.photoLimit}. Quita fotos o elige el plan Especial.` },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();
    const appUrl = getAppUrl();
    const referencia = randomUUID();

    // Plan temporal de prueba: activa sin cobro real para validar flujo y correo.
    if (planId === "prueba") {
      const { data: pago, error: pagoError } = await supabase
        .from("pagos")
        .insert({
          carta_id: carta.id,
          referencia,
          pasarela: "test",
          monto: 0,
          moneda: currency,
          estado: "aprobado",
          evento: { plan_id: planId, test: true },
        })
        .select("id, referencia")
        .single();

      if (pagoError || !pago) {
        return NextResponse.json({ error: pagoError?.message || "No se pudo iniciar la prueba." }, { status: 500 });
      }

      const expira = new Date();
      expira.setDate(expira.getDate() + 7);

      const { data: cartaActualizada } = await supabase
        .from("cartas")
        .update({ plan: planId, email, estado: "pagada", expira_en: expira.toISOString() })
        .eq("id", carta.id)
        .select("id, slug, email, contenido")
        .single();

      await recordEvent(carta.id, "pago_aprobado", {
        provider: "test",
        referencia,
        planId,
        moneda: currency,
        monto: 0,
        test: true,
      });

      // Enviar correo de entrega con enlace público y enlace privado de edición.
      try {
        const links = buildCartaLinks(cartaActualizada?.slug || carta.slug, token);
        const draft = ((cartaActualizada?.contenido || carta.contenido) || {}) as Partial<LetterDraft>;
        const emailPayload = renderCartaReadyEmail({
          recipientName: draft.recipientName,
          senderName: draft.senderName,
          publicUrl: links.publicUrl,
          editUrl: links.editUrl,
          planId,
          amountCents: 0,
          currency,
          paidAt: new Date().toISOString(),
          reference: referencia,
          buyerEmail: email,
        });
        const sent = await sendEmail({ to: email, ...emailPayload });
        await recordEvent(carta.id, sent.ok ? "email_enviado" : "email_error", {
          provider: "brevo",
          to: maskEmail(email),
          messageId: sent.id,
          error: sent.error,
          test: true,
        });
      } catch (e) {
        await recordEvent(carta.id, "email_error", {
          provider: "brevo",
          error: e instanceof Error ? e.message : "Error desconocido",
          test: true,
        });
      }

      return NextResponse.json({
        ok: true,
        referencia,
        checkoutUrl: `${appUrl}/listo/${carta.id}?ref=${encodeURIComponent(referencia)}&test=1`,
        transactionId: `test_${referencia}`,
        provider: "test",
        amount: 0,
        currency,
      });
    }

    if (currency === "COP" && !isWompiConfigured()) {
      return NextResponse.json(
        { error: "Los pagos en pesos todavía no están configurados. Escoge pago internacional o inténtalo más tarde." },
        { status: 503 }
      );
    }

    const amount = getPlanPriceCents(planId, currency); // SERVER-SIDE price
    const provider = currency === "COP" ? wompiProvider : getInternationalProvider();

    // Persist pending payment before redirecting to provider.
    const { data: pago, error: pagoError } = await supabase
      .from("pagos")
      .insert({
        carta_id: carta.id,
        referencia,
        pasarela: provider.name,
        monto: amount,
        moneda: currency,
        estado: "pendiente",
        evento: { plan_id: planId },
      })
      .select("id, referencia")
      .single();

    if (pagoError || !pago) {
      return NextResponse.json({ error: pagoError?.message || "No se pudo iniciar el pago." }, { status: 500 });
    }

    await supabase
      .from("cartas")
      .update({ plan: planId, email, estado: "pendiente" })
      .eq("id", carta.id);

    const successUrl =
      provider.name === "wompi"
        ? `${appUrl}/listo/${carta.id}?ref=${encodeURIComponent(referencia)}&via=wompi`
        : `${appUrl}/listo/${carta.id}?ref=${encodeURIComponent(referencia)}`;
    const checkout = await provider.createCheckout({
      cartaId: carta.id,
      planId,
      email,
      reference: referencia,
      country: request.headers.get("x-vercel-ip-country") || undefined,
      currency,
      amountCents: amount,
      successUrl,
      cancelUrl: `${appUrl}/crear/${carta.plantilla}?pago=cancelado`,
    });

    await supabase
      .from("pagos")
      .update({
        transaccion_id: checkout.checkoutId,
        evento: { plan_id: planId, checkout_id: checkout.checkoutId, provider: provider.name },
      })
      .eq("id", pago.id);

    await recordEvent(carta.id, "pago_iniciado", { plan_id: planId, referencia, provider: provider.name });

    // Best-effort backup email with private edit link (token is known only here).
    try {
      const links = buildCartaLinks(carta.slug, token);
      const draft = (carta.contenido || {}) as Partial<LetterDraft>;
      const backup = renderPaymentStartedEmail({
        recipientName: draft.recipientName,
        editUrl: links.editUrl,
      });
      const sent = await sendEmail({ to: email, ...backup });
      await recordEvent(carta.id, sent.ok ? "email_respaldo_enviado" : "email_respaldo_error", {
        to: maskEmail(email),
        error: sent.error,
      });
    } catch (e) {
      await recordEvent(carta.id, "email_respaldo_error", {
        error: e instanceof Error ? e.message : "Error desconocido",
      });
    }

    return NextResponse.json({
      ok: true,
      referencia,
      checkoutUrl: checkout.checkoutUrl,
      transactionId: checkout.checkoutId,
      provider: provider.name,
      amount,
      currency,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al iniciar el pago.";
    const status = message.includes("Supabase no está configurado") ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
