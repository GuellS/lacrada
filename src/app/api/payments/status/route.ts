import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { ensureSupabaseConfigured, getCartaByIdForEdit } from "@/lib/letters/service";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";

function getToken(request: Request) {
  const auth = request.headers.get("authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) return auth.slice(7).trim();
  return null;
}

export async function GET(request: Request) {
  try {
    ensureSupabaseConfigured();
    const ip = getClientIp(request);
    const rl = rateLimit({ key: `status:${ip}`, limit: 120, windowMs: 10 * 60 * 1000 });
    if (!rl.ok) return rateLimitResponse(rl.resetAt);
    const { searchParams } = new URL(request.url);
    const cartaId = searchParams.get("cartaId");
    const ref = searchParams.get("ref");
    const token = getToken(request);
    if (!cartaId) return NextResponse.json({ error: "Falta cartaId." }, { status: 400 });

    const supabase = createServiceClient();

    type CartaStatus = { id: string; slug: string; estado: string; plan: string; expira_en: string | null };
    let carta: CartaStatus | null = null;

    if (token) {
      const authorized = await getCartaByIdForEdit(cartaId, token);
      if (authorized) {
        carta = {
          id: authorized.id,
          slug: authorized.slug,
          estado: authorized.estado,
          plan: authorized.plan,
          expira_en: authorized.expira_en,
        };
      }
    }

    // Fallback: allow read-only status when a valid payment reference is provided for this carta.
    // This keeps /listo working even if the edit token was rotated after delivery email.
    if (!carta && ref) {
      const { data: pagoByRef } = await supabase
        .from("pagos")
        .select("carta_id")
        .eq("carta_id", cartaId)
        .eq("referencia", ref)
        .maybeSingle();
      if (pagoByRef) {
        const { data: c } = await supabase
          .from("cartas")
          .select("id, slug, estado, plan, expira_en")
          .eq("id", cartaId)
          .single();
        if (c) carta = c as CartaStatus;
      }
    }

    if (!carta) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

    let query = supabase
      .from("pagos")
      .select("id, referencia, estado, pasarela, moneda, monto, fecha")
      .eq("carta_id", cartaId)
      .order("fecha", { ascending: false })
      .limit(1);
    if (ref) query = query.eq("referencia", ref);
    const { data: pago } = await query.maybeSingle();

    return NextResponse.json({
      carta: { id: carta.id, slug: carta.slug, estado: carta.estado, plan: carta.plan, expira_en: carta.expira_en },
      pago: pago ?? null,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al consultar estado.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
