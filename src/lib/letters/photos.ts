import { createServiceClient } from "@/lib/supabase/server";
import { getSupabaseStorageBucket } from "@/lib/supabase/env";
import { getCartaByIdForEdit, ensureSupabaseConfigured } from "./service";

export async function uploadCartaPhoto(input: {
  cartaId: string;
  editToken: string;
  file: File;
  pie?: string;
  orden?: number;
}) {
  ensureSupabaseConfigured();
  const carta = await getCartaByIdForEdit(input.cartaId, input.editToken);
  if (!carta) throw new Error("No autorizado o carta no encontrada.");
  if (carta.estado === "bloqueada") throw new Error("Esta carta está bloqueada.");

  const bucket = getSupabaseStorageBucket();
  const supabase = createServiceClient();
  const ext = (input.file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const safeExt = ["jpg", "jpeg", "png", "webp"].includes(ext) ? ext : "jpg";
  const path = `${carta.id}/${crypto.randomUUID()}.${safeExt}`;

  const bytes = Buffer.from(await input.file.arrayBuffer());
  const { error: uploadError } = await supabase.storage.from(bucket).upload(path, bytes, {
    contentType: input.file.type || "image/jpeg",
    upsert: false,
  });
  if (uploadError) throw new Error(uploadError.message);

  const { data, error } = await supabase
    .from("fotos")
    .insert({
      carta_id: carta.id,
      ruta: path,
      pie: input.pie ?? "",
      orden: input.orden ?? 0,
    })
    .select("id, carta_id, ruta, pie, orden")
    .single();

  if (error || !data) throw new Error(error?.message || "No se pudo guardar la foto.");
  return data;
}

export async function deleteCartaPhoto(input: {
  cartaId: string;
  editToken: string;
  photoId: string;
}) {
  ensureSupabaseConfigured();
  const carta = await getCartaByIdForEdit(input.cartaId, input.editToken);
  if (!carta) throw new Error("No autorizado o carta no encontrada.");

  const supabase = createServiceClient();
  const { data: foto } = await supabase
    .from("fotos")
    .select("id, ruta, carta_id")
    .eq("id", input.photoId)
    .eq("carta_id", carta.id)
    .single();
  if (!foto) throw new Error("Foto no encontrada.");

  const bucket = getSupabaseStorageBucket();
  await supabase.storage.from(bucket).remove([foto.ruta]);
  await supabase.from("fotos").delete().eq("id", foto.id).eq("carta_id", carta.id);
  return { ok: true };
}
