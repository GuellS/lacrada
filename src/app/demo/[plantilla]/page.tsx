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
  "siempre-en-mi-corazon": "noche",
  "huellitas-eternas": "crema",
  "gracias-mama": "rosa",
  "mi-heroe-papa": "noche",
  "abuelos-inolvidables": "crema",
  "nuestra-historia": "vino",
  "feliz-cumpleanos": "crema",
  "gracias-por-existir": "rosa",
};

const fonts: Record<string, StyleSettings["font"]> = {
  aniversario: "clasica",
  "san-valentin": "manuscrita",
  "pedida-noviazgo": "clasica",
  perdoname: "moderna",
  "cumpleanos-amor": "manuscrita",
  "a-distancia": "moderna",
  "siempre-en-mi-corazon": "clasica",
  "huellitas-eternas": "manuscrita",
  "gracias-mama": "manuscrita",
  "mi-heroe-papa": "moderna",
  "abuelos-inolvidables": "clasica",
  "nuestra-historia": "clasica",
  "feliz-cumpleanos": "moderna",
  "gracias-por-existir": "manuscrita",
};

const people: Record<string, { to: string; from: string; nickname: string; start: string }> = {
  aniversario: { to: "Daniel", from: "Ana", nickname: "Mi persona favorita", start: "2022-02-14" },
  "san-valentin": { to: "Sofía", from: "Mateo", nickname: "Mi lugar bonito", start: "2023-02-14" },
  "pedida-noviazgo": { to: "Camila", from: "Lucas", nickname: "Mi persona favorita", start: "2024-04-20" },
  perdoname: { to: "Valentina", from: "Nicolás", nickname: "Mi amor", start: "2021-08-07" },
  "cumpleanos-amor": { to: "Martina", from: "Diego", nickname: "Mi vida", start: "2020-11-03" },
  "a-distancia": { to: "Emma", from: "Tomás", nickname: "Mi amor a la distancia", start: "2021-05-20" },
  "siempre-en-mi-corazon": { to: "Abuela Rosa", from: "Tu familia", nickname: "Siempre en nuestro corazón", start: "1950-05-10" },
  "huellitas-eternas": { to: "Luna", from: "Tu familia", nickname: "Mi compañera peluda", start: "2016-03-12" },
  "gracias-mama": { to: "Mamá", from: "Tu hija", nickname: "Mi lugar seguro", start: "2000-01-01" },
  "mi-heroe-papa": { to: "Papá", from: "Tu hijo", nickname: "Mi ejemplo", start: "2000-01-01" },
  "abuelos-inolvidables": { to: "Abuelos", from: "Su familia", nickname: "Nuestro tesoro", start: "1960-06-01" },
  "nuestra-historia": { to: "Nosotros", from: "Con amor", nickname: "Nuestra historia", start: "2022-01-15" },
  "feliz-cumpleanos": { to: "Laura", from: "Tus amigos", nickname: "Alguien muy especial", start: "1998-08-20" },
  "gracias-por-existir": { to: "Mariana", from: "Con gratitud", nickname: "Persona especial", start: "2023-04-10" },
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
  "siempre-en-mi-corazon": {
    reasons: [
      "Por los momentos que compartimos y que guardo con cariño.",
      "Por lo que me enseñaste sin darte cuenta.",
      "Por el amor que sigue presente en mi vida.",
      "Porque tu recuerdo me acompaña en los días importantes.",
    ],
    timeline: [
      { id: "r1", date: "1950-05-10", text: "Un día especial que marcó nuestra historia." },
      { id: "r2", date: "2000-06-15", text: "Un recuerdo familiar que siempre me hace sonreír." },
      { id: "r3", date: "2020-12-24", text: "Un momento juntos que guardo en el corazón." },
    ],
    secret: "Gracias por haber sido parte de mi vida. Tu recuerdo sigue vivo en mí.",
  },
  "huellitas-eternas": {
    reasons: [
      "Por la alegría que traías a cada día.",
      "Por tu compañía en los momentos tranquilos.",
      "Por la forma tan bonita en que querías.",
      "Porque dejaste huellas que no se borran.",
    ],
    timeline: [
      { id: "h1", date: "2016-03-12", text: "El día en que llegaste a casa." },
      { id: "h2", date: "2019-07-20", text: "Uno de tantos días felices juntos." },
      { id: "h3", date: "2024-11-05", text: "Un recuerdo tuyo que siempre me va a acompañar." },
    ],
    secret: "Siempre vas a ser parte de mi familia.",
  },
  "gracias-mama": {
    reasons: [
      "Por tu amor en cada etapa de mi vida.",
      "Por tu paciencia, incluso cuando no era fácil.",
      "Por los cuidados que a veces no vi en su momento.",
      "Porque siempre has sido un lugar seguro para mí.",
    ],
    timeline: [
      { id: "m1", date: "2000-01-01", text: "Desde el primer día, estuviste ahí para mí." },
      { id: "m2", date: "2010-05-10", text: "Un momento en el que tu apoyo lo cambió todo." },
      { id: "m3", date: "2024-05-12", text: "Hoy, agradeciendo todo lo que has hecho por mí." },
    ],
    secret: "Todo lo bueno que hay en mí también tiene algo de ti.",
  },
  "mi-heroe-papa": {
    reasons: [
      "Por tu ejemplo cuando más lo necesité.",
      "Por tus consejos, incluso los que entendí después.",
      "Por tu forma de estar presente.",
      "Porque me enseñaste a seguir adelante.",
    ],
    timeline: [
      { id: "p1", date: "2000-01-01", text: "Uno de mis primeros recuerdos contigo." },
      { id: "p2", date: "2012-06-17", text: "Un momento en el que aprendí algo importante de ti." },
      { id: "p3", date: "2024-06-16", text: "Hoy quiero decirte lo mucho que te admiro." },
    ],
    secret: "Gracias por ser mi ejemplo. Me siento orgulloso de ser tu hijo/a.",
  },
  "abuelos-inolvidables": {
    reasons: [
      "Por sus historias que nos hicieron imaginar otros tiempos.",
      "Por sus abrazos y su cariño sincero.",
      "Por las enseñanzas que siguen con nosotros.",
      "Porque su amor dejó raíces en nuestra familia.",
    ],
    timeline: [
      { id: "ab1", date: "1960-06-01", text: "El comienzo de una historia familiar que nos marcó." },
      { id: "ab2", date: "1995-12-24", text: "Una reunión familiar que todavía recordamos." },
      { id: "ab3", date: "2024-07-26", text: "Un recuerdo que nos hace sonreír cada vez que lo contamos." },
    ],
    secret: "Su amor sigue presente en cada uno de nosotros.",
  },
  "nuestra-historia": {
    reasons: [
      "Por cómo empezó todo, sin imaginar lo que vendría.",
      "Por los momentos simples que se volvieron inolvidables.",
      "Por lo que hemos aprendido juntos.",
      "Porque nuestra historia vale la pena guardarse.",
    ],
    timeline: [
      { id: "n1", date: "2022-01-15", text: "El día en que empezó nuestra historia." },
      { id: "n2", date: "2023-06-10", text: "Un momento que nos hizo sentir más cerca." },
      { id: "n3", date: "2025-01-15", text: "Un recuerdo más para seguir construyendo lo nuestro." },
    ],
    secret: "Lo mejor de esta historia es que todavía nos falta mucho por vivir.",
  },
  "feliz-cumpleanos": {
    reasons: [
      "Por tu forma de hacer más ligeros los días.",
      "Por lo especial que eres para quienes te rodean.",
      "Por los momentos bonitos que compartimos.",
      "Porque hoy merece celebrarse tu vida.",
    ],
    timeline: [
      { id: "fc1", date: "2022-08-20", text: "Un recuerdo bonito que compartimos." },
      { id: "fc2", date: "2024-08-20", text: "Otro cumpleaños celebrando lo especial que eres." },
    ],
    secret: "Ojalá la vida te devuelva multiplicado todo lo bonito que das.",
  },
  "gracias-por-existir": {
    reasons: [
      "Por tu forma de estar cuando hace falta.",
      "Por lo que aportas a mi vida sin darte cuenta.",
      "Por los momentos compartidos.",
      "Porque tu presencia hace una diferencia real.",
    ],
    timeline: [
      { id: "g1", date: "2023-04-10", text: "Un momento en el que tu presencia marcó la diferencia." },
      { id: "g2", date: "2024-10-05", text: "Un recuerdo que me hizo valorar aún más tenerte cerca." },
    ],
    secret: "Gracias por ser tú. Eso ya es mucho.",
  },
};

export default async function DemoPage({ params }: Props) {
  const { plantilla } = await params;
  const template = getTemplateById(plantilla);
  if (!template) notFound();

  const demo = extras[template.id] ?? {
    reasons: ["Por lo que significas para mí.", "Por los momentos que compartimos.", "Por lo que haces especial mi vida."],
    timeline: [
      { id: "d1", date: "2024-01-01", text: "Un momento que guardo con cariño." },
      { id: "d2", date: "2025-01-01", text: "Otro recuerdo que vale la pena conservar." },
    ],
    secret: "Gracias por ser parte de mi vida.",
  };
  const persona = people[template.id] ?? { to: "Alguien especial", from: "Con cariño", nickname: "Persona especial", start: "2024-01-01" };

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
