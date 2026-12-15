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
  "siempre-en-mi-corazon": {
    id: "siempre-en-mi-corazon",
    defaultHeroLine: "Hay personas que se quedan para siempre, incluso cuando ya no están.",
    defaultParticles: "stars",
    defaultTitle: "Siempre en mi corazón",
    defaultMessage:
      "Tu ausencia se siente, pero tu amor sigue aquí conmigo. Gracias por cada recuerdo, por cada enseñanza y por cada momento que compartimos.\n\nAunque ya no estés, tu huella vive en mi vida y en mi corazón.",
    suggestions: [
      {
        label: "Cariñoso",
        title: "Siempre en mi corazón",
        message:
          "Tu ausencia se siente, pero tu amor sigue aquí conmigo. Gracias por cada recuerdo, por cada enseñanza y por cada momento que compartimos.\n\nAunque ya no estés, tu huella vive en mi vida y en mi corazón.",
      },
      {
        label: "Sencillo",
        title: "Te recuerdo con amor",
        message:
          "Hoy quiero dedicarte estas palabras para honrar tu vida y todo lo que significaste para mí.\n\nTe llevo conmigo en los recuerdos más bonitos y en lo que me enseñaste.",
      },
    ],
    defaultReasons: [
      "Por los momentos que compartimos.",
      "Por lo que me enseñaste.",
      "Por el amor que dejó huella en mi vida.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "Un recuerdo bonito que guardo contigo" },
      { id: "t2", date: "", text: "Un momento que siempre llevaré en mi corazón" },
    ],
    defaultSecret: "Te extraño, pero también te agradezco por todo lo que fuiste en mi vida.",
    closing: "Con todo mi amor,",
  },
  "huellitas-eternas": {
    id: "huellitas-eternas",
    defaultHeroLine: "Algunas huellas no se borran nunca.",
    defaultParticles: "sparkles",
    defaultTitle: "Tus huellitas se quedan conmigo",
    defaultMessage:
      "Gracias por tu compañía, por tu alegría y por cada momento que hiciste más bonito. Tu forma de querer era única y dejó una huella enorme en mi vida.\n\nSiempre te voy a recordar con amor.",
    suggestions: [
      {
        label: "Tierno",
        title: "Tus huellitas se quedan conmigo",
        message:
          "Gracias por tu compañía, por tu alegría y por cada momento que hiciste más bonito. Tu forma de querer era única y dejó una huella enorme en mi vida.\n\nSiempre te voy a recordar con amor.",
      },
      {
        label: "Sencillo",
        title: "Gracias por acompañarme",
        message:
          "Fuiste parte de mi vida y de mi rutina de una forma muy especial. Te extraño, pero agradezco cada recuerdo que me dejaste.\n\nTus huellitas se quedan para siempre conmigo.",
      },
    ],
    defaultReasons: [
      "Por la alegría que traías a mis días.",
      "Por tu compañía incondicional.",
      "Por las huellitas que dejaste en mi corazón.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "El día en que llegaste a mi vida" },
      { id: "t2", date: "", text: "Un recuerdo feliz que guardo contigo" },
    ],
    defaultSecret: "Gracias por tanto amor en tan poco tiempo.",
    closing: "Con cariño infinito,",
  },
  "gracias-mama": {
    id: "gracias-mama",
    defaultHeroLine: "Hay abrazos que se sienten toda la vida.",
    defaultParticles: "petals",
    defaultTitle: "Gracias por tanto, mamá",
    defaultMessage:
      "Gracias por tu amor, por tu paciencia y por estar siempre. Hay cosas que solo entendí con el tiempo, y una de ellas es lo mucho que has hecho por mí.\n\nHoy quiero decirte que te valoro, te admiro y te quiero muchísimo.",
    suggestions: [
      {
        label: "Agradecido",
        title: "Gracias por tanto, mamá",
        message:
          "Gracias por tu amor, por tu paciencia y por estar siempre. Hay cosas que solo entendí con el tiempo, y una de ellas es lo mucho que has hecho por mí.\n\nHoy quiero decirte que te valoro, te admiro y te quiero muchísimo.",
      },
      {
        label: "Cariñoso",
        title: "Mamá, esto es para ti",
        message:
          "Tu cariño ha sido un lugar seguro en mi vida. Gracias por cuidarme, por escucharme y por darme tanto.\n\nTe llevo siempre en mi corazón.",
      },
    ],
    defaultReasons: [
      "Por tu amor incondicional.",
      "Por tu fuerza y tu paciencia.",
      "Por todo lo que has hecho por mí.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "Un recuerdo bonito contigo" },
      { id: "t2", date: "", text: "Una enseñanza que siempre me acompaña" },
    ],
    defaultSecret: "Eres una de las mejores partes de mi vida.",
    closing: "Con todo mi amor,",
  },
  "mi-heroe-papa": {
    id: "mi-heroe-papa",
    defaultHeroLine: "Algunos héroes no usan capa: se llaman papá.",
    defaultParticles: "sparkles",
    defaultTitle: "Mi héroe, papá",
    defaultMessage:
      "Gracias por tu ejemplo, por tu fuerza y por cada consejo que me ha acompañado. A veces no lo digo tanto como debería, pero valoro muchísimo todo lo que haces.\n\nEres una persona muy importante en mi vida.",
    suggestions: [
      {
        label: "Admiración",
        title: "Mi héroe, papá",
        message:
          "Gracias por tu ejemplo, por tu fuerza y por cada consejo que me ha acompañado. A veces no lo digo tanto como debería, pero valoro muchísimo todo lo que haces.\n\nEres una persona muy importante en mi vida.",
      },
      {
        label: "Cercano",
        title: "Gracias, papá",
        message:
          "Quise dedicarte estas palabras para recordarte lo mucho que significas para mí. Gracias por estar, por guiarme y por apoyarme.\n\nTe quiero y te admiro.",
      },
    ],
    defaultReasons: [
      "Por tu ejemplo.",
      "Por tu apoyo en los momentos importantes.",
      "Por la fuerza que me inspiras.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "Un recuerdo que guardo contigo" },
      { id: "t2", date: "", text: "Un consejo tuyo que me marcó" },
    ],
    defaultSecret: "Siempre voy a estar agradecido por tenerte en mi vida.",
    closing: "Con admiración y cariño,",
  },
  "abuelos-inolvidables": {
    id: "abuelos-inolvidables",
    defaultHeroLine: "Los recuerdos con ustedes son un tesoro que no se pierde.",
    defaultParticles: "petals",
    defaultTitle: "Abuelos inolvidables",
    defaultMessage:
      "Sus historias, sus abrazos y sus enseñanzas viven en nosotros. Gracias por el amor que sembraron y por los recuerdos que nos siguen acompañando.\n\nLo que compartimos con ustedes siempre será parte de nuestra familia.",
    suggestions: [
      {
        label: "Familiar",
        title: "Abuelos inolvidables",
        message:
          "Sus historias, sus abrazos y sus enseñanzas viven en nosotros. Gracias por el amor que sembraron y por los recuerdos que nos siguen acompañando.\n\nLo que compartimos con ustedes siempre será parte de nuestra familia.",
      },
      {
        label: "Agradecido",
        title: "Gracias por tanto",
        message:
          "Hay recuerdos que se quedan para siempre, y muchos de los más bonitos son con ustedes. Gracias por su cariño, por su tiempo y por todo lo que nos han enseñado.\n\nLos queremos mucho.",
      },
    ],
    defaultReasons: [
      "Por sus historias y enseñanzas.",
      "Por el cariño que siempre han dado.",
      "Por los recuerdos que guardamos en familia.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "Un recuerdo familiar inolvidable" },
      { id: "t2", date: "", text: "Una enseñanza que nos dejó huella" },
    ],
    defaultSecret: "Su amor sigue vivo en nuestra familia.",
    closing: "Con mucho cariño,",
  },
  "nuestra-historia": {
    id: "nuestra-historia",
    defaultHeroLine: "Cada recuerdo es una página más de lo nuestro.",
    defaultParticles: "hearts",
    defaultTitle: "Nuestra historia",
    defaultMessage:
      "Cada foto, cada fecha y cada recuerdo cuentan algo de lo que hemos vivido. Hay momentos pequeños que se volvieron grandes solo por compartirlos juntos.\n\nEsta es una forma bonita de guardar lo que somos y lo que hemos construido.",
    suggestions: [
      {
        label: "Romántico",
        title: "Nuestra historia",
        message:
          "Cada foto, cada fecha y cada recuerdo cuentan algo de lo que hemos vivido. Hay momentos pequeños que se volvieron grandes solo por compartirlos juntos.\n\nEsta es una forma bonita de guardar lo que somos y lo que hemos construido.",
      },
      {
        label: "Sencillo",
        title: "Lo que hemos vivido",
        message:
          "Quise guardar algunos momentos que significan mucho para mí. Cada recuerdo me hace sonreír y me recuerda lo bonito que es tener esta historia contigo.\n\nGracias por ser parte de ella.",
      },
    ],
    defaultReasons: [
      "Por los momentos que hemos compartido.",
      "Por lo que hemos construido juntos.",
      "Por lo que todavía nos falta vivir.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "Cómo empezó todo" },
      { id: "t2", date: "", text: "Un momento que marcó nuestra historia" },
      { id: "t3", date: "", text: "Un recuerdo que siempre vamos a guardar" },
    ],
    defaultSecret: "Lo mejor de esta historia es que sigue escribiéndose.",
    closing: "Con amor,",
  },
  "feliz-cumpleanos": {
    id: "feliz-cumpleanos",
    defaultHeroLine: "Hoy se celebra tu vida y todo lo que eres.",
    defaultParticles: "confetti",
    defaultTitle: "Feliz cumpleaños",
    defaultMessage:
      "Hoy celebro tu vida y lo especial que eres. Ojalá este nuevo año te traiga alegría, salud y momentos que te hagan sonreír de verdad.\n\nGracias por ser parte de mi vida.",
    suggestions: [
      {
        label: "Festivo",
        title: "Feliz cumpleaños",
        message:
          "Hoy celebro tu vida y lo especial que eres. Ojalá este nuevo año te traiga alegría, salud y momentos que te hagan sonreír de verdad.\n\nGracias por ser parte de mi vida.",
      },
      {
        label: "Cariñoso",
        title: "Hoy es tu día",
        message:
          "Quise dedicarte este detalle para recordarte lo mucho que te aprecio. Que hoy te sientas celebrado, querido y rodeado de cosas bonitas.\n\n¡Feliz cumpleaños!",
      },
    ],
    defaultReasons: [
      "Por la alegría que compartes.",
      "Por lo especial que eres.",
      "Por los buenos momentos que dejas.",
    ],
    defaultTimeline: [
      { id: "t1", date: "", text: "Un recuerdo bonito contigo" },
    ],
    defaultSecret: "Que este nuevo año te sorprenda con cosas hermosas.",
    closing: "Con mucho cariño,",
  },
  "gracias-por-existir": {
    id: "gracias-por-existir",
    defaultHeroLine: "Hay personas que hacen la vida más bonita solo por estar.",
    defaultParticles: "sparkles",
    defaultTitle: "Gracias por existir",
    defaultMessage:
      "Quería tomar un momento para decirte lo mucho que valoro tu presencia en mi vida. Gracias por lo que eres, por lo que das y por lo que significas para mí.\n\nA veces no lo decimos suficiente, pero personas como tú hacen una diferencia enorme.",
    suggestions: [
      {
        label: "Agradecido",
        title: "Gracias por existir",
        message:
          "Quería tomar un momento para decirte lo mucho que valoro tu presencia en mi vida. Gracias por lo que eres, por lo que das y por lo que significas para mí.\n\nA veces no lo decimos suficiente, pero personas como tú hacen una diferencia enorme.",
      },
      {
        label: "Cercano",
        title: "Gracias por estar",
        message:
          "Tu presencia ha significado más de lo que imaginas. Gracias por acompañarme, por escucharme y por ser alguien importante en mi vida.\n\nMe alegra mucho tenerte cerca.",
      },
    ],
    defaultReasons: [
      "Por tu forma de estar.",
      "Por lo que aportas a mi vida.",
      "Por ser alguien importante para mí.",
    ],
    defaultTimeline: [],
    defaultSecret: "Tu presencia vale más de lo que imaginas.",
    closing: "Gracias de corazón,",
  }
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
