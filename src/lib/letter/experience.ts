import type { TemplateId } from "@/config/templates";
import type { ParticleStyle, StyleSettings } from "./types";

export type LetterPalette = {
  accent: string;
  deep: string;
  soft: string;
  glow: string;
  ink: string;
  muted: string;
  surface: string;
  gradient: string;
};

const PALETTES: Record<StyleSettings["theme"], LetterPalette> = {
  vino: {
    accent: "#B3173A",
    deep: "#4C0B1D",
    soft: "#F7DCE2",
    glow: "#E9A6B4",
    ink: "#2A1520",
    muted: "#6A4F58",
    surface: "#FFFCFD",
    gradient: "linear-gradient(160deg, #FFF9FA 0%, #FFEFF2 55%, #FBE3E8 100%)",
  },
  rosa: {
    accent: "#C0556F",
    deep: "#6E2337",
    soft: "#FFE3EA",
    glow: "#F3B7C5",
    ink: "#2E1820",
    muted: "#7A5560",
    surface: "#FFFBFC",
    gradient: "linear-gradient(160deg, #FFF9FB 0%, #FFEDF2 55%, #FCE0E8 100%)",
  },
  noche: {
    accent: "#8E4F6A",
    deep: "#241327",
    soft: "#EADDE3",
    glow: "#C9A6B7",
    ink: "#241326",
    muted: "#63506A",
    surface: "#FDFAFD",
    gradient: "linear-gradient(160deg, #FBF7FA 0%, #F2E7EE 55%, #E8DAE4 100%)",
  },
  crema: {
    accent: "#A66A45",
    deep: "#4F2B1B",
    soft: "#F3E4D5",
    glow: "#E0C3A6",
    ink: "#2E1F16",
    muted: "#745646",
    surface: "#FFFCF8",
    gradient: "linear-gradient(160deg, #FFFBF6 0%, #FBF0E4 55%, #F4E3D2 100%)",
  },
};

export function getPalette(theme: StyleSettings["theme"] | undefined): LetterPalette {
  return PALETTES[theme ?? "vino"] ?? PALETTES.vino;
}

export type LetterWidget = "hearts" | "proposal" | "candles" | "distance" | "hug";

export function getWidget(templateId: TemplateId | string): LetterWidget {
  switch (templateId) {
    case "pedida-noviazgo":
      return "proposal";
    case "cumpleanos-amor":
    case "feliz-cumpleanos":
      return "candles";
    case "a-distancia":
      return "distance";
    case "perdoname":
    case "siempre-en-mi-corazon":
    case "huellitas-eternas":
      return "hug";
    default:
      return "hearts";
  }
}

export const PARTICLE_OPTIONS: { id: ParticleStyle; name: string; sample: string }[] = [
  { id: "hearts", name: "Corazones", sample: "♥" },
  { id: "petals", name: "Pétalos", sample: "❀" },
  { id: "sparkles", name: "Destellos", sample: "✦" },
  { id: "confetti", name: "Confeti", sample: "▮" },
  { id: "stars", name: "Estrellas", sample: "✧" },
  { id: "none", name: "Sin adornos", sample: "·" },
];

export function getParticleGlyphs(style: ParticleStyle): string[] {
  switch (style) {
    case "hearts":
      return ["♥", "♡", "❤"];
    case "petals":
      return ["❀", "✿", "❁"];
    case "sparkles":
      return ["✦", "✧", "✶"];
    case "confetti":
      return ["▮", "▯", "▰"];
    case "stars":
      return ["✧", "☆", "✦"];
    default:
      return [];
  }
}

export const WIDGET_COPY: Record<
  LetterWidget,
  { eyebrow: string; title: string; body: string }
> = {
  hearts: {
    eyebrow: "Un momento para ti",
    title: "Toca el corazón",
    body: "Cada toque guarda un pedacito de lo que siento. Llena el corazón y mira lo que pasa.",
  },
  proposal: {
    eyebrow: "La pregunta",
    title: "¿Quieres caminar esto conmigo?",
    body: "No hay prisa. Solo quiero que sepas que mi respuesta favorita empieza contigo.",
  },
  candles: {
    eyebrow: "Pide un deseo",
    title: "Sopla las velas",
    body: "Toca cada vela para apagarla. Yo ya pedí el mío: seguir celebrando la vida contigo.",
  },
  distance: {
    eyebrow: "Aunque haya kilómetros",
    title: "Un abrazo que cruza la distancia",
    body: "Toca el botón cada vez que me extrañes. Del otro lado, yo también estoy pensando en ti.",
  },
  hug: {
    eyebrow: "Con calma",
    title: "Un abrazo para ti",
    body: "No quiero pedirte que lo olvides. Solo quiero que sepas que me importas y que quiero hacerlo mejor.",
  },
};
