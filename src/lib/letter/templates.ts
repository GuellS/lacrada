import type { TemplateId } from "@/config/templates";
import type { LetterDraft, ParticleStyle, TimelineItem } from "./types";

export type TemplateContent = {
  id: TemplateId;
  defaultTitle: string;
  defaultMessage: string;
  defaultHeroLine: string;
  defaultParticles: ParticleStyle;
  suggestions: { label: string; title: string; message: string }[];
  defaultReasons: string[];
  defaultTimeline: TimelineItem[];
  defaultSecret: string;
  closing: string;
  hasYesNoButtons?: boolean;
};

export const templateContent: Record<TemplateId, TemplateContent> = {
  aniversario: {
    id: "aniversario",
    defaultHeroLine: "Una historia que sigo eligiendo, todos los días.",
    defaultParticles: "hearts",
    defaultTitle: "Un año más contigo",
    defaultMessage:
      "Hoy celebro el tiempo que llevamos juntos y todo lo que hemos construido. Gracias por tu cariño, por tu paciencia y por hacer que mi vida se sienta más bonita contigo.\n\nQuiero seguir eligiéndote, en los días fáciles y también en los que cuestan un poco más.",
    suggestions: [
      {
        label: "Cariñoso",
        title: "Un año más contigo",
        message:
          "Hoy celebro el tiempo que llevamos juntos y todo lo que hemos construido. Gracias por tu cariño, por tu paciencia y por hacer que mi vida se sienta más bonita contigo.\n\nQuiero seguir eligiéndote, en los días fáciles y también en los que cuestan un poco más.",
      },
      {
        label: "Sencillo",
        title: "Feliz aniversario",
        message:
          "Estar contigo me ha enseñado lo bonito que es compartir la vida con alguien especial. Gracias por cada momento, por cada risa y por cada abrazo.\n\nMe hace feliz lo que somos y lo que estamos construyendo.",
      },
      {
        label: "Profundo",
        title: "Lo nuestro vale mucho",
        message:
          "Mirar hacia atrás y ver todo lo que hemos vivido me llena de gratitud. Contigo aprendí que el amor también se hace de detalles, de cuidado y de presencia.\n\nGracias por este tiempo a mi lado. Quiero seguir escribiendo esta historia contigo.",
      },
    ],
    defaultReasons: [
      "Por cómo me haces sentir en calma.",
      "Por tu forma de cuidar lo nuestro.",
      "Por las risas que compartimos.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "El día en que nos conocimos" },
      { id: "t2", date: "", text: "Nuestro primer momento inolvidable" },
    ],
    defaultSecret: "Y por si alguna vez lo dudas: eres mi lugar favorito.",
    closing: "Con todo mi amor,",
  },
  "san-valentin": {
    id: "san-valentin",
    defaultHeroLine: "Un pedacito de mi corazón, solo para ti.",
    defaultParticles: "petals",
    defaultTitle: "Hoy quería decirte algo",
    defaultMessage:
      "No hace falta una fecha especial para quererte, pero hoy quiero aprovechar para recordarte lo mucho que significas para mí.\n\nTu forma de ser, tu sonrisa y tu manera de estar hacen mi vida más linda.",
    suggestions: [
      {
        label: "Romántico",
        title: "Hoy quería decirte algo",
        message:
          "No hace falta una fecha especial para quererte, pero hoy quiero aprovechar para recordarte lo mucho que significas para mí.\n\nTu forma de ser, tu sonrisa y tu manera de estar hacen mi vida más linda.",
      },
      {
        label: "Ligero",
        title: "Un detalle para ti",
        message:
          "Te dejo esta carta para recordarte algo simple: me encantas. Me gusta lo que somos, me gusta hablar contigo y me gusta compartir mi tiempo contigo.\n\nGracias por ser tú.",
      },
    ],
    defaultReasons: [
      "Por tu sonrisa.",
      "Por cómo me escuchas.",
      "Por lo bien que me haces sentir.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "Un momento que guardo con cariño" },
    ],
    defaultSecret: "Me gustas más de lo que esta carta puede decir.",
    closing: "Con cariño,",
  },
  "pedida-noviazgo": {
    id: "pedida-noviazgo",
    defaultHeroLine: "Hay preguntas que se hacen con el corazón.",
    defaultParticles: "sparkles",
    defaultTitle: "Tengo algo que preguntarte",
    defaultMessage:
      "Me gusta lo que somos, me gusta cómo me haces sentir y me encanta imaginar lo que podemos vivir juntos.\n\nHay algo que quiero preguntarte con el corazón en la mano...",
    suggestions: [
      {
        label: "Directo",
        title: "Tengo algo que preguntarte",
        message:
          "Me gusta lo que somos, me gusta cómo me haces sentir y me encanta imaginar lo que podemos vivir juntos.\n\nHay algo que quiero preguntarte con el corazón en la mano...",
      },
      {
        label: "Tierno",
        title: "Me gustas mucho",
        message:
          "Desde que llegaste a mi vida, todo se siente distinto de una forma bonita. Me gusta compartir contigo, conocerte y pasar tiempo a tu lado.\n\nPor eso hoy quiero hacerte una pregunta importante.",
      },
      {
        label: "Sincero",
        title: "Quiero algo bonito contigo",
        message:
          "No quería dejar pasar lo que siento. Me haces bien, me haces sonreír y me gustaría dar un paso más contigo.\n\nAsí que aquí va, con honestidad y con muchas ganas.",
      },
    ],
    defaultReasons: [
      "Porque me haces sonreír sin esfuerzo.",
      "Porque contigo todo se siente natural.",
      "Porque quiero conocerte cada día más.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "Cuando empezó todo" },
      { id: "t2", date: "", text: "El momento en que supe que me gustabas" },
    ],
    defaultSecret: "Pase lo que pase, me alegra haberte conocido.",
    closing: "Con ilusión,",
    hasYesNoButtons: true,
  },
  perdoname: {
    id: "perdoname",
    defaultHeroLine: "A veces las palabras más difíciles son las que más valen.",
    defaultParticles: "petals",
    defaultTitle: "Lo siento, de verdad",
    defaultMessage:
      "Sé que me equivoqué y entiendo cómo te hizo sentir. No quiero justificarme, solo decirte con honestidad que lo siento.\n\nMe importas mucho y quiero cuidar mejor lo que tenemos.",
    suggestions: [
      {
        label: "Sincero",
        title: "Lo siento, de verdad",
        message:
          "Sé que me equivoqué y entiendo cómo te hizo sentir. No quiero justificarme, solo decirte con honestidad que lo siento.\n\nMe importas mucho y quiero cuidar mejor lo que tenemos.",
      },
      {
        label: "Cercano",
        title: "Perdóname",
        message:
          "He pensado mucho en lo que pasó y sé que pude hacerlo mejor. Me duele haberte lastimado.\n\nQuiero escucharte, aprender y hacer las cosas bien contigo.",
      },
    ],
    defaultReasons: [
      "Porque lo que tenemos es importante para mí.",
      "Porque valoro cada momento contigo.",
      "Porque quiero cuidar tu corazón.",
    ],
    defaultTimeline: [],
    defaultSecret: "Gracias por leerme hasta aquí.",
    closing: "De corazón,",
  },
  "cumpleanos-amor": {
    id: "cumpleanos-amor",
    defaultHeroLine: "Hoy el mundo celebra que existes.",
    defaultParticles: "confetti",
    defaultTitle: "Feliz cumpleaños",
    defaultMessage:
      "Hoy celebro tu vida y la suerte que tengo de compartirla contigo. Deseo que este nuevo año te traiga calma, alegría y cosas bonitas.\n\nMe encanta acompañarte y verte crecer.",
    suggestions: [
      {
        label: "Festivo",
        title: "Feliz cumpleaños",
        message:
          "Hoy celebro tu vida y la suerte que tengo de compartirla contigo. Deseo que este nuevo año te traiga calma, alegría y cosas bonitas.\n\nMe encanta acompañarte y verte crecer.",
      },
      {
        label: "Dulce",
        title: "Hoy celebras tú",
        message:
          "Que hoy te sientas querido, celebrado y abrazado. Gracias por existir y por hacer mi vida más especial.\n\nOjalá este año te devuelva todo lo bonito que das.",
      },
    ],
    defaultReasons: [
      "Por tu forma de iluminar los días.",
      "Por tu corazón.",
      "Por todo lo que eres.",
    ],
    defaultTimeline: [],
    defaultSecret: "Mi deseo de cumpleaños es seguir cerca de ti.",
    closing: "Con amor,",
  },
  "a-distancia": {
    id: "a-distancia",
    defaultHeroLine: "Cerca del corazón, aunque haya kilómetros.",
    defaultParticles: "stars",
    defaultTitle: "La distancia no nos cambia",
    defaultMessage:
      "Nos separan kilómetros, pero no lo que siento por ti. Te pienso más de lo que imaginas y extraño los momentos que compartimos.\n\nMientras llega el día de volver a vernos, te dejo esta carta cerquita.",
    suggestions: [
      {
        label: "Cercano",
        title: "La distancia no nos cambia",
        message:
          "Nos separan kilómetros, pero no lo que siento por ti. Te pienso más de lo que imaginas y extraño los momentos que compartimos.\n\nMientras llega el día de volver a vernos, te dejo esta carta cerquita.",
      },
      {
        label: "Esperanzador",
        title: "Pronto nos vemos",
        message:
          "La distancia no es fácil, pero también me recuerda lo mucho que vales para mí. Cada día que pasa es un día menos para reencontrarnos.\n\nGracias por seguir aquí, conmigo, incluso de lejos.",
      },
    ],
    defaultReasons: [
      "Porque me haces sentir cerca aunque estés lejos.",
      "Porque lo nuestro vale la espera.",
      "Porque contigo quiero lo de verdad.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "La última vez que nos vimos" },
      { id: "t2", date: "", text: "El próximo reencuentro (pronto)" },
    ],
    defaultSecret: "Si pudiera, te abrazaría ahora mismo.",
    closing: "Contando los días,",
  },
};

export function getTemplateContent(id: TemplateId): TemplateContent {
  return templateContent[id];
}

export function createDraft(templateId: TemplateId): LetterDraft {
  const t = getTemplateContent(templateId);
  return {
    version: 1,
    templateId,
    senderName: "",
    recipientName: "",
    nickname: "",
    startDate: "",
    title: t.defaultTitle,
    message: t.defaultMessage,
    heroLine: t.defaultHeroLine,
    photos: [],
    music: { mode: "none", trackId: null, embedUrl: "" },
    reasonsEnabled: true,
    reasons: [...t.defaultReasons],
    timelineEnabled: t.defaultTimeline.length > 0,
    timeline: t.defaultTimeline.map((x) => ({ ...x })),
    secretEnabled: true,
    secretMessage: t.defaultSecret,
    style: { theme: "vino", font: "clasica" },
    experience: { particles: t.defaultParticles, interactive: true },
    updatedAt: "",
  };
}
