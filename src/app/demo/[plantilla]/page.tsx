import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTemplateById, templates, type TemplateId } from "@/config/templates";
import { DEMO_PHOTOS } from "@/config/demo-content";
import { createDraft } from "@/lib/letter/templates";
import type { LetterDraft, StyleSettings, TimelineItem } from "@/lib/letter/types";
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

const fonts: Record<string, StyleSettings["font"]> = {
  aniversario: "clasica",
  "san-valentin": "manuscrita",
  "pedida-noviazgo": "clasica",
  perdoname: "moderna",
  "cumpleanos-amor": "manuscrita",
  "a-distancia": "moderna",
};

const people: Record<string, { to: string; from: string; nickname: string; start: string }> = {
  aniversario: { to: "Daniel", from: "Ana", nickname: "Mi persona favorita", start: "2022-02-14" },
  "san-valentin": { to: "Sofía", from: "Mateo", nickname: "Mi lugar bonito", start: "2023-02-14" },
  "pedida-noviazgo": { to: "Camila", from: "Lucas", nickname: "Mi persona favorita", start: "2024-04-20" },
  perdoname: { to: "Valentina", from: "Nicolás", nickname: "Mi amor", start: "2021-08-07" },
  "cumpleanos-amor": { to: "Martina", from: "Diego", nickname: "Mi vida", start: "2020-11-03" },
  "a-distancia": { to: "Emma", from: "Tomás", nickname: "Mi amor a la distancia", start: "2021-05-20" },
};

type DemoExtras = {
  reasons: string[];
  timeline: TimelineItem[];
  secret: string;
  closingLine?: string;
};

const extras: Record<TemplateId, DemoExtras> = {
  aniversario: {
    reasons: [
      "Por cómo me haces sentir en calma, incluso en los días raros.",
      "Por tu forma de cuidar lo nuestro sin hacer ruido.",
      "Por las risas que aparecen en cualquier momento.",
      "Porque contigo hasta lo cotidiano se vuelve recuerdo.",
    ],
    timeline: [
      { id: "a1", date: "2022-02-14", text: "El día en que todo empezó. Yo no sabía que una conversación podía cambiarme la vida." },
      { id: "a2", date: "2022-06-11", text: "Nuestra primera cita. Llegué nervioso y me fui pensando en ti todo el camino." },
      { id: "a3", date: "2023-02-14", text: "Un año contigo. Ese día entendí que quería seguir sumando fechas a tu lado." },
      { id: "a4", date: "2024-12-31", text: "Terminamos el año abrazados, contando todo lo bueno que nos pasó." },
    ],
    secret: "Y por si alguna vez lo dudas: eres mi lugar favorito en el mundo.",
  },
  "san-valentin": {
    reasons: [
      "Por tu sonrisa de mañana, antes del café.",
      "Por cómo me escuchas cuando ni yo sé explicarme.",
      "Por lo bien que me haces sentir sin intentarlo.",
      "Porque contigo cualquier plan se vuelve especial.",
    ],
    timeline: [
      { id: "s1", date: "2023-02-14", text: "La primera vez que te dije lo mucho que me gustabas." },
      { id: "s2", date: "2023-07-08", text: "Ese paseo largo en el que hablamos de todo sin mirar la hora." },
      { id: "s3", date: "2024-02-14", text: "Un año después, volví a elegirte. Y lo haría otra vez." },
    ],
    secret: "Me gustas más de lo que esta carta se atreve a decir.",
  },
  "pedida-noviazgo": {
    reasons: [
      "Porque me haces sonreír sin esfuerzo.",
      "Porque contigo todo se siente natural.",
      "Porque quiero conocerte cada día más.",
      "Porque imaginar un futuro contigo me hace bien.",
    ],
    timeline: [
      { id: "p1", date: "2024-04-20", text: "Cuando empezó todo. Una charla simple que se quedó conmigo." },
      { id: "p2", date: "2024-09-14", text: "El momento en que supe que me gustabas en serio." },
      { id: "p3", date: "2025-01-06", text: "Hoy, escribiendo esta carta con el corazón en la mano." },
    ],
    secret: "Pase lo que pase, me alegra haberte conocido.",
  },
  perdoname: {
    reasons: [
      "Porque lo que tenemos es importante para mí.",
      "Porque valoro cada momento contigo.",
      "Porque quiero cuidar tu corazón mejor de lo que lo hice.",
      "Porque aprender contigo también es amor.",
    ],
    timeline: [
      { id: "e1", date: "2021-08-07", text: "El día que te conocí y todo se volvió más ligero." },
      { id: "e2", date: "2024-11-19", text: "El momento en el que me di cuenta de que tenía que escucharte más." },
      { id: "e3", date: "2025-02-02", text: "Hoy, eligiendo las palabras con calma y sin excusas." },
    ],
    secret: "Gracias por leerme hasta aquí. No lo doy por sentado.",
  },
  "cumpleanos-amor": {
    reasons: [
      "Por tu forma de iluminar cualquier lugar al que llegas.",
      "Porque me haces mejor persona sin pedírmelo.",
      "Por las canciones que cantas mal y me encantan.",
      "Porque cada año contigo es un regalo distinto.",
    ],
    timeline: [
      { id: "c1", date: "2020-11-03", text: "El primer cumpleaños que pasamos juntos." },
      { id: "c2", date: "2022-11-03", text: "La sorpresa que casi arruino y que terminó siendo nuestro mejor recuerdo." },
      { id: "c3", date: "2024-11-03", text: "Un año más de tu vida, y yo con la suerte de acompañarte." },
    ],
    secret: "Que este nuevo año te traiga cosas bonitas. Y ojalá me dejes acompañarte en ellas.",
  },
  "a-distancia": {
    reasons: [
      "Porque la distancia nunca le ganó a lo que sentimos.",
      "Porque tu voz calma mis días difíciles.",
      "Porque cada videollamada vale el desvelo.",
      "Porque contigo hasta esperar se siente bonito.",
    ],
    timeline: [
      { id: "d1", date: "2021-05-20", text: "El día que cruzamos palabras por primera vez." },
      { id: "d2", date: "2022-01-08", text: "La primera vez que nos vimos en persona. Los nervios y el abrazo." },
      { id: "d3", date: "2024-07-15", text: "El viaje que nos dejó fotos y la certeza de que esto vale." },
    ],
    secret: "Donde sea que estés, una parte de mí ya está contigo.",
  },
};

export default async function DemoPage({ params }: Props) {
  const { plantilla } = await params;
  const template = getTemplateById(plantilla);
  if (!template) notFound();

  const demo = extras[template.id];
  const persona = people[template.id];

  const draft: LetterDraft = {
    ...createDraft(template.id),
    senderName: persona?.from ?? "",
    recipientName: persona?.to ?? "",
    nickname: persona?.nickname ?? "",
    startDate: persona?.start ?? "",
    music: {
      mode: "library",
      trackId: template.id === "perdoname" || template.id === "a-distancia" ? "piano-suave-2" : "piano-suave-1",
      embedUrl: "",
    },
    reasonsEnabled: demo.reasons.length > 0,
    reasons: demo.reasons,
    timelineEnabled: demo.timeline.length > 0,
    timeline: demo.timeline,
    secretEnabled: true,
    secretMessage: demo.secret,
    style: {
      theme: themes[template.id] ?? "vino",
      font: fonts[template.id] ?? "clasica",
    },
    photos: [],
  };

  const photos = DEMO_PHOTOS.map((photo, i) => ({
    id: photo.id,
    url: photo.src,
    caption: photo.caption,
    pie: photo.caption,
    orden: i,
  }));

  return (
    <main>
      <LetterSite draft={draft} templateId={template.id} photos={photos} mode="public" demo />
    </main>
  );
}
