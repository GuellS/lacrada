import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { adminGetCarta, recordEvent, rotateEditToken } from "@/lib/letters/service";
import { buildCartaLinks, renderCartaReadyEmail, sendEmail } from "@/lib/email/brevo";
import type { LetterDraft } from "@/lib/letter/types";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  try {
    const { id } = await params;
    const data = await adminGetCarta(id);
    if (!data) return NextResponse.json({ error: "No encontrada." }, { status: 404 });
    const carta = data.carta as { id: string; slug: string; email: string | null; estado: string };
    if (!carta.email) return NextResponse.json({ error: "La carta no tiene correo." }, { status: 400 });

    // Load full content for name personalization.
    const { createServiceClient } = await import("@/lib/supabase/server");
    const supabase = createServiceClient();
    const { data: full } = await supabase.from("cartas").select("contenido").eq("id", id).single();
    const draft = ((full?.contenido || {}) as Partial<LetterDraft>) ?? {};

    const editToken = await rotateEditToken(id);
    const links = buildCartaLinks(carta.slug, editToken);
    const email = renderCartaReadyEmail({
      recipientName: draft.recipientName,
      senderName: draft.senderName,
      publicUrl: links.publicUrl,
      editUrl: links.editUrl,
    });
    const sent = await sendEmail({ to: (carta.email ? carta.email.replace(/(^.).*(@.*$)/,'***') : ''), ...email });
    await recordEvent(id, sent.ok ? "email_reenviado" : "email_error", {
      to: (carta.email ? carta.email.replace(/(^.).*(@.*$)/,'***') : ''),
      messageId: sent.id,
      error: sent.error,
    });
    if (!sent.ok) return NextResponse.json({ error: sent.error || "No se pudo enviar." }, { status: 500 });
    return NextResponse.json({ ok: true, id: sent.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

