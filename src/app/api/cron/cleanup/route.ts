import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { ensureSupabaseConfigured, recordEvent } from "@/lib/letters/service";
import { getSupabaseStorageBucket } from "@/lib/supabase/env";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET || process.env.ADMIN_SECRET;
  const auth = request.headers.get("authorization");
  const provided = auth?.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : null;
  if (!secret || provided !== secret) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  try {
    ensureSupabaseConfigured();
    const supabase = createServiceClient();
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);

    // Find old unpaid drafts.
    const { data: cartas, error } = await supabase
      .from("cartas")
      .select("id")
      .in("estado", ["borrador", "pendiente"])
      .lt("creada_en", cutoff.toISOString())
      .limit(100);

    if (error) throw new Error(error.message);
    const ids = (cartas || []).map((c) => c.id as string);
    if (ids.length === 0) return NextResponse.json({ ok: true, deleted: 0 });

    // Delete photos from storage.
    const bucket = getSupabaseStorageBucket();
    for (const cartaId of ids) {
      const { data: fotos } = await supabase
        .from("fotos")
        .select("ruta")
        .eq("carta_id", cartaId);
      const paths = ((fotos || []) as Array<{ ruta: string }>).map((f) => f.ruta).filter(Boolean);
      if (paths.length > 0) {
        await supabase.storage.from(bucket).remove(paths);
      }
    }

    const { error: delError } = await supabase.from("cartas").delete().in("id", ids);
    if (delError) throw new Error(delError.message);

    await recordEvent(null, "cleanup_borradores", { deleted: ids.length });
    return NextResponse.json({ ok: true, deleted: ids.length });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error en cleanup.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
