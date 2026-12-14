import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCartaByEditToken } from "@/lib/letters/service";
import { getTemplateById } from "@/config/templates";
import { LetterEditor } from "@/components/editor/letter-editor";
import type { LetterDraft } from "@/lib/letter/types";

type Props = { params: Promise<{ token: string }> };

export const metadata: Metadata = {
  title: "Editar tu pÃ¡gina",
  robots: { index: false, follow: false, nocache: true },
};

export const instant = false;

export default async function EditarCartaPage({ params }: Props) {
  const { token } = await params;
  if (!token || token.length < 20) notFound();

  let carta;
  try {
    carta = await getCartaByEditToken(token);
  } catch {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF4F6] px-5 py-16">
        <div className="w-full max-w-md rounded-[2rem] border border-[#ECDADF] bg-white/90 p-8 text-center shadow-[0_10px_30px_rgba(90,15,36,0.06)]">
          <h1 className="font-display text-3xl tracking-[-0.02em] text-[#5A0F24]">No pudimos abrir el editor</h1>
          <p className="mt-4 text-base leading-7 text-[#6A4F58]">
            Falta configurar la base de datos o hubo un problema temporal. Intenta de nuevo en un momento.
          </p>
        </div>
      </main>
    );
  }

  if (!carta) notFound();

  const template = getTemplateById(carta.plantilla);
  if (!template) notFound();

  const draft = carta.contenido as LetterDraft;

  return (
    <main className="flex-1">
      <div className="border-b border-[#F0DEE2] bg-[#FFF8F9]">
        <div className="section-shell py-3">
          <p className="text-sm text-[#6A4F58]">
            <span className="font-semibold text-[#5A0F24]">Enlace privado de ediciÃ³n.</span> Los cambios que hagas se guardan en esta carta.
            {carta.estado === "pagada" ? " Tu enlace pÃºblico seguirÃ¡ funcionando." : " Esta carta aÃºn no estÃ¡ publicada."}
          </p>
        </div>
      </div>
      <LetterEditor
        template={template}
        initialDraft={draft}
        initialServerIds={{ cartaId: carta.id, editToken: token, slug: carta.slug }}
      />
    </main>
  );
}

