import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTemplateById, templates } from "@/config/templates";
import { createDraft } from "@/lib/letter/templates";
import type { LetterDraft, StyleSettings } from "@/lib/letter/types";
import { LetterSite } from "@/components/letter/letter-site";

type Props = { params: Promise<{ plantilla: string }> };

// Fixed demo list: render inline instead of streaming a fallback that waits
// for requestAnimationFrame to be revealed.
export const instant = false;

export const metadata: Metadata = {
  title: "Página de ejemplo",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return templates.map((t) => ({ plantilla: t.id }));
}

const themes: Record<string, StyleSettings["theme"]> = {
  aniversario: "vino",
  "san-valentin": "rosa",
  "pedida-noviazgo": "rosa",
  perdoname: "noche",
  "cumpleanos-amor": "crema",
  "a-distancia": "noche",
};

const people: Record<string, { to: string; from: string; nickname: string }> = {
  aniversario: { to: "Daniel", from: "Ana", nickname: "Mi persona favorita" },
  "san-valentin": { to: "Sofía", from: "Mateo", nickname: "Mi lugar bonito" },
  "pedida-noviazgo": { to: "Camila", from: "Lucas", nickname: "Mi persona favorita" },
  perdoname: { to: "Valentina", from: "Nicolás", nickname: "Mi amor" },
  "cumpleanos-amor": { to: "Martina", from: "Diego", nickname: "Mi vida" },
  "a-distancia": { to: "Emma", from: "Tomás", nickname: "Mi amor a la distancia" },
};

function photo(id: string, caption: string, from: string, to: string, glyph: string, order: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700">
    <defs>
      <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${from}"/>
        <stop offset="1" stop-color="${to}"/>
      </linearGradient>
    </defs>
    <rect width="900" height="700" fill="url(#g${id})"/>
    <circle cx="720" cy="140" r="180" fill="#ffffff" opacity="0.16"/>
    <circle cx="180" cy="580" r="230" fill="#ffffff" opacity="0.12"/>
    <text x="450" y="400" text-anchor="middle" font-family="Georgia, serif" font-size="190" fill="#ffffff" opacity="0.85">${glyph}</text>
  </svg>`;
  return {
    id,
    url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    caption,
    pie: caption,
    orden: order,
  };
}

export default async function DemoPage({ params }: Props) {
  const { plantilla } = await params;
  const template = getTemplateById(plantilla);
  if (!template) notFound();

  const draft: LetterDraft = {
    ...createDraft(template.id),
    senderName: people[template.id]?.from ?? "",
    recipientName: people[template.id]?.to ?? "",
    nickname: people[template.id]?.nickname ?? "",
    startDate: "2022-02-14",
    style: { theme: themes[template.id] ?? "vino", font: "clasica" },
    photos: [],
  };

  const photos = [
    photo("p1", "El día que todo empezó", "#F6C6D2", "#B3173A", "♥", 0),
    photo("p2", "Nuestro lugar favorito", "#E9D3B6", "#A66A45", "✿", 1),
    photo("p3", "Una tarde que guardo", "#D9C7E0", "#6D4C6A", "✦", 2),
  ];

  return (
    <main>
      <div className="fixed left-3 top-3 z-[80] flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#5A0F24] shadow-lg backdrop-blur">
        <span className="rounded-full bg-[#B3173A] px-2 py-0.5 text-[0.6rem] font-extrabold tracking-[0.08em] text-white uppercase">
          Ejemplo
        </span>
        <Link href={`/crear/${template.id}`} className="underline underline-offset-2">
          Crear la mía
        </Link>
      </div>
      <LetterSite draft={draft} templateId={template.id} photos={photos} mode="public" />
    </main>
  );
}
