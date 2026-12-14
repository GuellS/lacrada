import { createServiceClient } from "@/lib/supabase/server";
import { getSupabaseStorageBucket, hasSupabaseServiceEnv } from "@/lib/supabase/env";
import { generateEditToken, generateSlug, hashToken, timingSafeEqualHex } from "@/lib/security";
import type { LetterDraft } from "@/lib/letter/types";

export type CartaEstado = "borrador" | "pendiente" | "pagada" | "bloqueada";
export type PlanId = "esencial" | "especial" | "prueba";

export type CartaRow = {
  id: string;
  slug: string;
  plantilla: string;
  contenido: LetterDraft | Record<string, unknown>;
  plan: PlanId;
  estado: CartaEstado;
  email: string | null;
  token_edicion_hash: string;
  creada_en: string;
  actualizada_en: string;
  expira_en: string | null;
};

export type FotoRow = {
  id: string;
  carta_id: string;
  ruta: string;
  pie: string;
  orden: number;
};

export function ensureSupabaseConfigured() {
  if (!hasSupabaseServiceEnv()) {
    throw new Error(
      "Supabase no está configurado. Completa NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en .env.local."
    );
  }
}

export async function createCarta(input: {
  plantilla: string;
  contenido: LetterDraft;
  plan?: PlanId;
  email?: string | null;
}) {
  ensureSupabaseConfigured();
  const supabase = createServiceClient();
  const slug = generateSlug(18);
  const editToken = generateEditToken(32);
  const tokenHash = hashToken(editToken);

  const { data, error } = await supabase
    .from("cartas")
    .insert({
      slug,
      plantilla: input.plantilla,
      contenido: input.contenido,
      plan: input.plan ?? "esencial",
      estado: "borrador",
      email: input.email ?? null,
      token_edicion_hash: tokenHash,
    })
    .select("id, slug, plantilla, estado, creada_en")
    .single();

  if (error || !data) {
    throw new Error(error?.message || "No se pudo crear la carta.");
  }

  await recordEvent(data.id, "editor_creado");

  return { carta: data, editToken };
}

export async function getCartaByIdForEdit(cartaId: string, editToken: string) {
  ensureSupabaseConfigured();
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("cartas")
    .select("*")
    .eq("id", cartaId)
    .single();
  if (error || !data) return null;
  const ok = timingSafeEqualHex((data as CartaRow).token_edicion_hash, hashToken(editToken));
  if (!ok) return null;
  return data as CartaRow;
}

export async function getCartaByEditToken(editToken: string) {
  ensureSupabaseConfigured();
  const supabase = createServiceClient();
  const tokenHash = hashToken(editToken);
  const { data, error } = await supabase
    .from("cartas")
    .select("*")
    .eq("token_edicion_hash", tokenHash)
    .maybeSingle();
  if (error || !data) return null;
  return data as CartaRow;
}

export async function rotateEditToken(cartaId: string) {
  ensureSupabaseConfigured();
  const supabase = createServiceClient();
  const editToken = generateEditToken(32);
  const tokenHash = hashToken(editToken);
  const { error } = await supabase
    .from("cartas")
    .update({ token_edicion_hash: tokenHash })
    .eq("id", cartaId);
  if (error) throw new Error(error.message || "No se pudo generar el enlace de edición.");
  return editToken;
}

export async function updateCarta(input: {
  cartaId: string;
  editToken: string;
  contenido: LetterDraft;
  plan?: PlanId;
  email?: string | null;
}) {
  ensureSupabaseConfigured();
  const carta = await getCartaByIdForEdit(input.cartaId, input.editToken);
  if (!carta) throw new Error("No autorizado o carta no encontrada.");
  if (carta.estado === "bloqueada") throw new Error("Esta carta está bloqueada.");

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("cartas")
    .update({
      contenido: input.contenido,
      plan: input.plan ?? carta.plan,
      email: input.email ?? carta.email,
    })
    .eq("id", carta.id)
    .select("id, slug, estado, actualizada_en")
    .single();

  if (error || !data) throw new Error(error?.message || "No se pudo guardar la carta.");
  return data;
}

export async function getPaidCartaBySlug(slug: string) {
  ensureSupabaseConfigured();
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("cartas")
    .select("id, slug, plantilla, contenido, plan, estado, creada_en, expira_en")
    .eq("slug", slug)
    .single();

  if (error || !data) return null;
  const carta = data as Pick<
    CartaRow,
    "id" | "slug" | "plantilla" | "contenido" | "plan" | "estado" | "creada_en" | "expira_en"
  >;

  // SECURITY: never expose content unless paid.
  if (carta.estado !== "pagada") {
    return { blocked: true as const, estado: carta.estado };
  }

  // Check expiration
  if (carta.expira_en && new Date(carta.expira_en).getTime() < Date.now()) {
    return { blocked: true as const, estado: "expirada" as const };
  }

  const { data: fotos } = await supabase
    .from("fotos")
    .select("id, carta_id, ruta, pie, orden")
    .eq("carta_id", carta.id)
    .order("orden", { ascending: true });

  const bucket = getSupabaseStorageBucket();
  const signedFotos = await Promise.all(
    ((fotos as FotoRow[]) || []).map(async (foto) => {
      const { data: signed } = await supabase.storage
        .from(bucket)
        .createSignedUrl(foto.ruta, 60 * 30); // 30 minutes
      return {
        id: foto.id,
        url: signed?.signedUrl ?? null,
        pie: foto.pie,
        orden: foto.orden,
      };
    })
  );

  await recordEvent(carta.id, "abierta");

  return {
    blocked: false as const,
    carta,
    fotos: signedFotos.filter((f) => f.url),
  };
}

export async function recordEvent(
  cartaId: string | null,
  nombre: string,
  metadata: Record<string, unknown> = {}
) {
  try {
    ensureSupabaseConfigured();
    const supabase = createServiceClient();
    await supabase.from("eventos").insert({ carta_id: cartaId, nombre, metadata });
  } catch {
    // Do not break user flow if analytics event fails.
  }
}

export async function adminFindCartas(query: string) {
  ensureSupabaseConfigured();
  const supabase = createServiceClient();
  const q = query.trim();
  let req = supabase
    .from("cartas")
    .select("id, slug, plantilla, plan, estado, email, creada_en, actualizada_en, expira_en")
    .order("creada_en", { ascending: false })
    .limit(30);

  if (q) {
    // Search by email, slug, or id (exact-ish). PostgREST or() syntax.
    const safe = q.replace(/[,%()]/g, "");
    req = req.or(`email.ilike.%${safe}%,slug.ilike.%${safe}%,id.eq.${safe}`);
  }

  const { data, error } = await req;
  if (error) throw new Error(error.message);
  return (data || []) as Array<
    Pick<CartaRow, "id" | "slug" | "plantilla" | "plan" | "estado" | "email" | "creada_en" | "actualizada_en" | "expira_en">
  >;
}

export async function adminGetCarta(cartaId: string) {
  ensureSupabaseConfigured();
  const supabase = createServiceClient();
  const { data: carta, error } = await supabase
    .from("cartas")
    .select("id, slug, plantilla, plan, estado, email, creada_en, actualizada_en, expira_en")
    .eq("id", cartaId)
    .single();
  if (error || !carta) return null;
  const { data: pagos } = await supabase
    .from("pagos")
    .select("id, referencia, pasarela, transaccion_id, monto, moneda, estado, fecha")
    .eq("carta_id", cartaId)
    .order("fecha", { ascending: false });
  return { carta, pagos: pagos || [] };
}
