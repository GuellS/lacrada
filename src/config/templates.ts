export type TemplateId =
  | "aniversario"
  | "san-valentin"
  | "pedida-noviazgo"
  | "perdoname"
  | "cumpleanos-amor"
  | "a-distancia";

export type Template = {
  id: TemplateId;
  name: string;
  shortDescription: string;
  accent: string;
  accentSoft: string;
  envelopeColor: string;
  paperColor: string;
  emoji: string;
  sample: {
    to: string;
    from: string;
    title: string;
    message: string;
  };
};

export const templates: Template[] = [
  {
    id: "aniversario",
    name: "Aniversario",
    shortDescription: "Para celebrar el tiempo que llevan eligiéndose.",
    accent: "#891339",
    accentSoft: "#F7DCE2",
    envelopeColor: "#891339",
    paperColor: "#FFE6E6",
    emoji: "♥",
    sample: {
      to: "Mi persona favorita",
      from: "Quien te ama",
      title: "Un año más contigo",
      message:
        "Cada día a tu lado me confirma que lo nuestro vale cada segundo. Gracias por este tiempo juntos y por todo lo que aún nos queda.",
    },
  },
  {
    id: "san-valentin",
    name: "San Valentín / Amor y Amistad",
    shortDescription: "Un detalle que se siente cercano, estés donde estés.",
    accent: "#E63968",
    accentSoft: "#FBE4EA",
    envelopeColor: "#E63968",
    paperColor: "#FFEAF0",
    emoji: "♡",
    sample: {
      to: "A ti",
      from: "Con cariño",
      title: "Hoy quería decirte algo",
      message:
        "No hace falta una fecha especial para quererte, pero hoy aprovecho para recordarte lo mucho que significas para mí.",
    },
  },
  {
    id: "pedida-noviazgo",
    name: "Pedida de noviazgo",
    shortDescription: "La pregunta importante, en una carta que no se olvida.",
    accent: "#A77A2A",
    accentSoft: "#FBF1D8",
    envelopeColor: "#E8C88D",
    paperColor: "#FFF5DC",
    emoji: "✦",
    sample: {
      to: "Tú",
      from: "Yo",
      title: "Tengo algo que preguntarte",
      message:
        "Me gusta lo que somos, me gusta cómo me haces sentir y me encanta imaginar lo que viene. ¿Quieres ser mi novia / mi novio?",
    },
  },
  {
    id: "perdoname",
    name: "Perdóname",
    shortDescription: "Cuando las palabras importan más que nunca.",
    accent: "#6E8FA8",
    accentSoft: "#EAF3FA",
    envelopeColor: "#B8D5ED",
    paperColor: "#EDF6FC",
    emoji: "❦",
    sample: {
      to: "Mi amor",
      from: "Yo",
      title: "Lo siento, de verdad",
      message:
        "Sé que me equivoqué y no quiero dejar pasar lo que siento. Me importas demasiado como para no decirte, con calma, que lo siento.",
    },
  },
  {
    id: "cumpleanos-amor",
    name: "Cumpleaños de mi amor",
    shortDescription: "Un cumpleaños que se abre y se guarda para siempre.",
    accent: "#D67A52",
    accentSoft: "#FFF0E6",
    envelopeColor: "#FFB889",
    paperColor: "#FFEDD9",
    emoji: "✧",
    sample: {
      to: "Mi vida",
      from: "Tu persona",
      title: "Feliz cumpleaños",
      message:
        "Hoy celebro tu vida y la suerte que tengo de estar cerca. Que este nuevo año te traiga cosas bonitas, y ojalá me dejes acompañarte en ellas.",
    },
  },
  {
    id: "a-distancia",
    name: "A distancia",
    shortDescription: "Para acortar kilómetros con palabras que se quedan.",
    accent: "#7A69A8",
    accentSoft: "#F1ECFA",
    envelopeColor: "#C4B5EA",
    paperColor: "#F0EAFB",
    emoji: "✈",
    sample: {
      to: "Mi amor a la distancia",
      from: "Quien te espera",
      title: "La distancia no nos cambia",
      message:
        "Nos separan kilómetros, pero no lo que siento por ti. Mientras llega el día de volver a vernos, te dejo esta carta cerquita.",
    },
  },
];

export function getTemplateById(id: string): Template | undefined {
  return templates.find((t) => t.id === id);
}
