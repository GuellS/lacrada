export type TemplateId =
  | "aniversario"
  | "san-valentin"
  | "pedida-noviazgo"
  | "perdoname"
  | "cumpleanos-amor"
  | "a-distancia"
  | "siempre-en-mi-corazon"
  | "huellitas-eternas"
  | "gracias-mama"
  | "mi-heroe-papa"
  | "abuelos-inolvidables"
  | "nuestra-historia"
  | "feliz-cumpleanos"
  | "gracias-por-existir";

export type TemplateCategory = "amor" | "familia" | "recuerdos" | "celebracion";

export const TEMPLATE_CATEGORIES: { id: TemplateCategory; label: string }[] = [
  { id: "amor", label: "Amor y pareja" },
  { id: "familia", label: "Familia" },
  { id: "recuerdos", label: "Recuerdos" },
  { id: "celebracion", label: "Celebración y gratitud" },
];

export type Template = {
  id: TemplateId;
  name: string;
  shortDescription: string;
  category: TemplateCategory;
  accent: string;
  accentSoft: string;
  envelopeColor: string;
  paperColor: string;
  emoji: string;
  seal: "heart" | "star" | "flower" | "paw" | "olive" | "gift";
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
    category: "amor",
    accent: "#891339",
    accentSoft: "#F7DCE2",
    envelopeColor: "#891339",
    paperColor: "#FFE6E6",
    emoji: "♥",
    seal: "heart",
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
    category: "amor",
    accent: "#E63968",
    accentSoft: "#FBE4EA",
    envelopeColor: "#E63968",
    paperColor: "#FFEAF0",
    emoji: "♥",
    seal: "heart",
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
    category: "amor",
    accent: "#A77A2A",
    accentSoft: "#FBF1D8",
    envelopeColor: "#E8C88D",
    paperColor: "#FFF5DC",
    emoji: "💍",
    seal: "heart",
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
    category: "amor",
    accent: "#6E8FA8",
    accentSoft: "#EAF3FA",
    envelopeColor: "#B8D5ED",
    paperColor: "#EDF6FC",
    emoji: "🕊️",
    seal: "heart",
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
    category: "amor",
    accent: "#D67A52",
    accentSoft: "#FFF0E6",
    envelopeColor: "#FFB889",
    paperColor: "#FFEDD9",
    emoji: "🎂",
    seal: "heart",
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
    category: "amor",
    accent: "#7A69A8",
    accentSoft: "#F1ECFA",
    envelopeColor: "#C4B5EA",
    paperColor: "#F0EAFB",
    emoji: "✈️",
    seal: "heart",
    sample: {
      to: "Mi amor a la distancia",
      from: "Quien te espera",
      title: "La distancia no nos cambia",
      message:
        "Nos separan kilómetros, pero no lo que siento por ti. Mientras llega el día de volver a vernos, te dejo esta carta cerquita.",
    },
  },
  {
    id: "siempre-en-mi-corazon",
    name: "Siempre en mi corazón",
    shortDescription: "Para recordar a un familiar que falleció y honrar los momentos compartidos.",
    category: "recuerdos",
    accent: "#6B7280",
    accentSoft: "#F3F4F6",
    envelopeColor: "#D7DCE5",
    paperColor: "#F8F7F5",
    emoji: "⭐",
    seal: "star",
    sample: {
      to: "Quien siempre extraño",
      from: "Con todo mi amor",
      title: "Siempre en mi corazón",
      message:
        "Tu ausencia se siente, pero tu amor sigue aquí conmigo. Gracias por cada recuerdo, por cada enseñanza y por lo que dejaste en mi vida.",
    },
  },
  {
    id: "huellitas-eternas",
    name: "Huellitas eternas",
    shortDescription: "Para recordar a un perro, gato o cualquier mascota que dejó una huella especial.",
    category: "recuerdos",
    accent: "#8B6A4B",
    accentSoft: "#F8F1EA",
    envelopeColor: "#DCC7B1",
    paperColor: "#FBF6F1",
    emoji: "🐾",
    seal: "paw",
    sample: {
      to: "Mi compañero peludo",
      from: "Quien te quiere siempre",
      title: "Tus huellitas se quedan conmigo",
      message:
        "Gracias por tu compañía, por tu alegría y por cada momento que hiciste más bonito. Tu huella se queda para siempre en mi corazón.",
    },
  },
  {
    id: "gracias-mama",
    name: "Gracias por tanto, mamá",
    shortDescription: "Para agradecer, celebrar y recordar el amor de una madre.",
    category: "familia",
    accent: "#C76B86",
    accentSoft: "#FBECEF",
    envelopeColor: "#F0C7D1",
    paperColor: "#FFF6F8",
    emoji: "🌸",
    seal: "flower",
    sample: {
      to: "Mamá",
      from: "Con amor",
      title: "Gracias por tanto, mamá",
      message:
        "Gracias por tu amor, por tu paciencia y por estar siempre. Hay cosas que solo entendí con el tiempo, y una de ellas es lo mucho que has hecho por mí.",
    },
  },
  {
    id: "mi-heroe-papa",
    name: "Mi héroe, papá",
    shortDescription: "Para dedicar unas palabras especiales a un padre.",
    category: "familia",
    accent: "#4F7A99",
    accentSoft: "#EDF4F9",
    envelopeColor: "#C9DCE9",
    paperColor: "#F6FAFD",
    emoji: "⭐",
    seal: "star",
    sample: {
      to: "Papá",
      from: "Con admiración",
      title: "Mi héroe, papá",
      message:
        "Gracias por tu ejemplo, por tu fuerza y por cada consejo que me ha acompañado. Hoy quiero decirte lo importante que eres para mí.",
    },
  },
  {
    id: "abuelos-inolvidables",
    name: "Abuelos inolvidables",
    shortDescription: "Para conservar sus enseñanzas, fotografías y recuerdos familiares.",
    category: "familia",
    accent: "#7A8B5A",
    accentSoft: "#F3F6EC",
    envelopeColor: "#D7E2C4",
    paperColor: "#FAFCF6",
    emoji: "🌿",
    seal: "olive",
    sample: {
      to: "Mis abuelos",
      from: "Su familia",
      title: "Abuelos inolvidables",
      message:
        "Sus historias, sus abrazos y sus enseñanzas viven en nosotros. Gracias por el amor que sembraron y por los recuerdos que nos siguen acompañando.",
    },
  },
  {
    id: "nuestra-historia",
    name: "Nuestra historia",
    shortDescription: "Para contar una historia mediante fotografías, fechas y recuerdos.",
    category: "celebracion",
    accent: "#A15C6D",
    accentSoft: "#F8EFF1",
    envelopeColor: "#E8D0D7",
    paperColor: "#FFF8F9",
    emoji: "📖",
    seal: "heart",
    sample: {
      to: "Nosotros",
      from: "Con amor",
      title: "Nuestra historia",
      message:
        "Cada foto, cada fecha y cada recuerdo cuentan algo de lo que hemos vivido. Esta es una forma bonita de guardar lo que somos y lo que hemos construido juntos.",
    },
  },
  {
    id: "feliz-cumpleanos",
    name: "Feliz cumpleaños",
    shortDescription: "Para cualquier amigo, familiar o persona especial, sin limitarse a parejas.",
    category: "celebracion",
    accent: "#D08A3A",
    accentSoft: "#FFF6E8",
    envelopeColor: "#F3D7A8",
    paperColor: "#FFFBF2",
    emoji: "🎁",
    seal: "gift",
    sample: {
      to: "Alguien muy especial",
      from: "Con mucho cariño",
      title: "Feliz cumpleaños",
      message:
        "Hoy celebro tu vida y lo especial que eres. Ojalá este nuevo año te traiga alegría, salud y momentos que te hagan sonreír de verdad.",
    },
  },
  {
    id: "gracias-por-existir",
    name: "Gracias por existir",
    shortDescription: "Para expresar gratitud a alguien importante en nuestra vida.",
    category: "celebracion",
    accent: "#B85C7A",
    accentSoft: "#FAEEF2",
    envelopeColor: "#EBC8D5",
    paperColor: "#FFF8FA",
    emoji: "🌷",
    seal: "flower",
    sample: {
      to: "Alguien importante para mí",
      from: "Gracias de corazón",
      title: "Gracias por existir",
      message:
        "Quería tomar un momento para decirte lo mucho que valoro tu presencia en mi vida. Gracias por lo que eres, por lo que das y por lo que significas para mí.",
    },
  },
];

export function getTemplateById(id: string): Template | undefined {
  return templates.find((t) => t.id === id);
}
