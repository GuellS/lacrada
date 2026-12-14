import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPaidCartaBySlug } from "@/lib/letters/service";
import { PublicLetter } from "@/components/letter/public-letter";
import type { LetterDraft } from "@/lib/letter/types";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: "Tienes una página",
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    },
    alternates: { canonical: `/c/${slug}` },
  };
}

export default function CartaPublicaPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#FFF4F6] px-5 py-16">
          <p className="font-hand text-2xl text-[#8A5A67]">Abriendo tu página...</p>
        </main>
      }
    >
      <CartaPublicaContent params={params} />
    </Suspense>
  );
}

async function CartaPublicaContent({ params }: Props) {
  const { slug } = await params;

  let result: Awaited<ReturnType<typeof getPaidCartaBySlug>>;
  try {
    result = await getPaidCartaBySlug(slug);
  } catch {
    // If Supabase is not configured or fails, do not leak anything.
    return <Unavailable reason="config" />;
  }

  if (!result) notFound();

  if (result.blocked) {
    const reason =
      result.estado === "pendiente"
        ? "pending"
        : result.estado === "expirada"
          ? "expired"
          : "unavailable";
    return <Unavailable reason={reason} />;
  }

  const draft = result.carta.contenido as LetterDraft;

  const storagePhotos = result.fotos
    .map((f) => ({ id: f.id, url: f.url, pie: f.pie ?? "", orden: f.orden ?? 0 }))
    .filter((f): f is { id: string; url: string; pie: string; orden: number } => typeof f.url === "string" && f.url.length > 0);

  const draftPhotos = Array.isArray(draft.photos)
    ? (draft.photos as Array<Record<string, unknown>>)
        .map((p, i) => ({
          id: typeof p?.id === "string" ? p.id : `draft-${i}`,
          url: typeof p?.dataUrl === "string" ? p.dataUrl : typeof p?.url === "string" ? p.url : "",
          pie: typeof p?.caption === "string" ? p.caption : typeof p?.pie === "string" ? p.pie : "",
          orden: i,
        }))
        .filter((p) => p.url.length > 0)
    : [];

  const fotos = storagePhotos.length > 0 ? storagePhotos : draftPhotos;

  return (
    <main>
      <PublicLetter
        draft={draft}
        templateId={result.carta.plantilla}
        photos={fotos}
      />
    </main>
  );
}

function Unavailable({ reason }: { reason: "pending" | "unavailable" | "config" | "expired" }) {
  const title =
    reason === "pending"
      ? "Esta página aún se está preparando"
      : reason === "expired"
        ? "Esta página ya no está disponible"
        : "Esta página no está disponible";
  const body =
    reason === "pending"
      ? "El pago todavía se está confirmando. Si acabas de pagar, puede tardar un momento. Vuelve a intentar en un rato."
      : reason === "expired"
        ? "El enlace de esta página venció. Si la creaste tú, puedes escribirnos y te ayudamos."
        : "Este enlace no está disponible por ahora.";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFF4F6] px-5 py-16">
      <div className="w-full max-w-md rounded-[2rem] border border-[#ECDADF] bg-white/90 p-8 text-center shadow-[0_10px_30px_rgba(90,15,36,0.06)]">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7DCE2] text-2xl text-[#B3173A]" aria-hidden="true">
          ♥
        </div>
        <h1 className="mt-5 font-display text-3xl tracking-[-0.02em] text-[#5A0F24]">{title}</h1>
        <p className="mt-4 text-base leading-7 text-[#6A4F58]">{body}</p>
        {reason === "expired" && (
          <a
            href="mailto:lacradasoporte@gmail.com"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-[#D8B7C0] px-5 text-sm font-bold text-[#5A0F24] hover:bg-[#FFF8F9]"
          >
            Contactar soporte
          </a>
        )}
      </div>
    </main>
  );
}
