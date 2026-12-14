import { createServiceClient } from "@/lib/supabase/server";
import { recordEvent, rotateEditToken } from "@/lib/letters/service";
import { getPlanPriceCents, type PaidPlanId } from "@/lib/payments/config";
import { buildCartaLinks, renderCartaReadyEmail, sendEmail } from "@/lib/email/brevo";
import type { LetterDraft } from "@/lib/letter/types";
import type { PriceCurrency } from "@/config/pricing";
import type { WebhookVerification } from "./types";

type PagoRow = {
  id: string;
  carta_id: string;
  referencia: string;
  pasarela: string;
  transaccion_id: string | null;
  monto: number;
  moneda: string;
  estado: string;
  evento: { plan_id?: PaidPlanId; [k: string]: unknown } | null;
};

function maskEmail(email: string) {
  const [user, domain] = email.split("@");
  if (!domain) return "***";
  const visible = user.slice(0, 2);
  return `${visible}***@${domain}`;
}

export async function fulfillVerifiedPayment(
  providerName: "paddle" | "dlocal" | "wompi",
  verification: WebhookVerification
) {
  const supabase = createServiceClient();
  const reference = verification.reference;
  const transactionId = verification.transactionId;

  let pago: PagoRow | null = null;
  if (transactionId) {
    const { data } = await supabase
      .from("pagos")
      .select("*")
      .eq("transaccion_id", transactionId)
      .limit(1)
      .maybeSingle();
    pago = (data as PagoRow | null) ?? null;
  }
  if (!pago && reference) {
    const { data } = await supabase
      .from("pagos")
      .select("*")
      .eq("referencia", reference)
      .limit(1)
      .maybeSingle();
    pago = (data as PagoRow | null) ?? null;
  }
  // Compatibilidad con pagos antiguos que usaban el id de la carta como referencia.
  if (!pago && reference) {
    const { data } = await supabase
      .from("pagos")
      .select("*")
      .eq("carta_id", reference)
      .order("fecha", { ascending: false })
      .limit(1)
      .maybeSingle();
    pago = (data as PagoRow | null) ?? null;
  }

  if (!pago) {
    await recordEvent(null, "webhook_pago_no_encontrado", {
      provider: providerName,
      transactionId,
      reference,
      eventType: verification.eventType,
    });
    return { ok: true as const, ignored: true as const };
  }

  if (pago.estado === "aprobado") {
    return { ok: true as const, idempotent: true as const };
  }

  const planId = (pago.evento?.plan_id as PaidPlanId | undefined) ?? "esencial";
  const moneda = (pago.moneda || "USD").toUpperCase();
  // El monto esperado es el que guardamos al iniciar el pago (en centavos).
  const expectedAmount =
    typeof pago.monto === "number" && pago.monto > 0
      ? pago.monto
      : getPlanPriceCents(planId, moneda === "COP" ? "COP" : ("USD" as PriceCurrency));

  if (verification.status === "approved") {
    if (typeof verification.amount === "number" && verification.amount !== expectedAmount) {
      await supabase
        .from("pagos")
        .update({ estado: "error", evento: { ...pago.evento, verification, reason: "amount_mismatch" } })
        .eq("id", pago.id);
      await recordEvent(pago.carta_id, "pago_monto_invalido", {
        provider: providerName,
        expectedAmount,
        got: verification.amount,
      });
      return { ok: false as const, error: "Monto invÃ¡lido.", status: 400 as const };
    }
    if (verification.currency && verification.currency.toUpperCase() !== moneda) {
      await supabase
        .from("pagos")
        .update({ estado: "error", evento: { ...pago.evento, verification, reason: "currency_mismatch" } })
        .eq("id", pago.id);
      await recordEvent(pago.carta_id, "pago_moneda_invalida", {
        provider: providerName,
        expected: moneda,
        got: verification.currency,
      });
      return { ok: false as const, error: "Moneda invÃ¡lida.", status: 400 as const };
    }

    await supabase
      .from("pagos")
      .update({
        estado: "aprobado",
        transaccion_id: transactionId ?? pago.transaccion_id,
        evento: { ...pago.evento, verification, provider: providerName },
      })
      .eq("id", pago.id);

    const expira = new Date();
    expira.setDate(expira.getDate() + (planId === "especial" ? 365 : 180));

    const { data: carta } = await supabase
      .from("cartas")
      .update({ estado: "pagada", expira_en: expira.toISOString(), plan: planId })
      .eq("id", pago.carta_id)
      .select("id, slug, email, contenido")
      .single();

    await recordEvent(pago.carta_id, "pago_aprobado", {
      provider: providerName,
      referencia: pago.referencia,
      transactionId,
      planId,
      moneda,
      monto: expectedAmount,
    });

    // Send delivery email to the buyer with a fresh private edit link.
    if (carta?.email) {
      try {
        const editToken = await rotateEditToken(pago.carta_id);
        const links = buildCartaLinks(carta.slug, editToken);
        const draft = (carta.contenido || {}) as Partial<LetterDraft>;
        const email = renderCartaReadyEmail({
          recipientName: draft.recipientName,
          senderName: draft.senderName,
          publicUrl: links.publicUrl,
          editUrl: links.editUrl,
          planId,
          amountCents: expectedAmount,
          currency: moneda,
          paidAt: new Date().toISOString(),
          reference: pago.referencia,
          buyerEmail: carta.email,
        });
        const sent = await sendEmail({ to: carta.email, ...email });
        await recordEvent(pago.carta_id, sent.ok ? "email_enviado" : "email_error", {
          provider: "brevo",
          to: maskEmail(carta.email),
          messageId: sent.id,
          error: sent.error,
        });
      } catch (e) {
        await recordEvent(pago.carta_id, "email_error", {
          provider: "brevo",
          error: e instanceof Error ? e.message : "Error desconocido",
        });
      }
    }

    return { ok: true as const, activated: true as const };
  }

  if (verification.status === "failed") {
    await supabase
      .from("pagos")
      .update({ estado: "rechazado", evento: { ...pago.evento, verification } })
      .eq("id", pago.id);
    await recordEvent(pago.carta_id, "pago_rechazado", {
      provider: providerName,
      referencia: pago.referencia,
    });
    return { ok: true as const, rejected: true as const };
  }

  await supabase
    .from("pagos")
    .update({ evento: { ...pago.evento, lastVerification: verification } })
    .eq("id", pago.id);
  return { ok: true as const, pending: true as const };
}

