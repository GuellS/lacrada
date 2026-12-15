"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Template } from "@/config/templates";
import { TEMPLATE_CATEGORIES, type TemplateCategory } from "@/config/templates";
import { DEMO_FEATURES, DEMO_PHOTOS } from "@/config/demo-content";
import { copy } from "@/content/es";

type Props = {
  templates: Template[];
  showNotes?: boolean;
};

const notes: Record<string, string> = {
  "pedida-noviazgo": "Incluye botones de respuesta: \"Sí\" y \"Claro que sí\".",
  "san-valentin": "También funciona para Amor y Amistad.",
  "a-distancia": "Ideal para cerrar la distancia con palabras.",
  "siempre-en-mi-corazon": "Un espacio respetuoso para recordar y honrar.",
  "huellitas-eternas": "Para recordar a una mascota con cariño.",
};

function sealIcon(seal: Template["seal"]) {
  switch (seal) {
    case "star":
      return "★";
    case "flower":
      return "❀";
    case "paw":
      return "🐾";
    case "olive":
      return "🌿";
    case "gift":
      return "🎁";
    case "heart":
    default:
      return "♥";
  }
}

function motif(template: Template) {
  switch (template.id) {
    case "aniversario":
      return <span className="text-[11px] tracking-[0.35em] text-[#C9A45C]">— ♥ —</span>;
    case "san-valentin":
      return <span className="text-lg text-[#D94B72]">♥</span>;
    case "pedida-noviazgo":
      return <span className="font-hand text-base text-[#8A6230]">¿Quieres?</span>;
    case "perdoname":
      return <span className="text-sm text-[#7FA6C4]">🕊</span>;
    case "cumpleanos-amor":
      return <span className="text-sm text-[#D88A5B]">🎂</span>;
    case "a-distancia":
      return <span className="text-[11px] tracking-[0.2em] text-[#8C7AB8]">· · ✈ · ·</span>;
    case "siempre-en-mi-corazon":
      return <span className="text-sm text-[#8A8F99]">★</span>;
    case "huellitas-eternas":
      return <span className="text-sm text-[#9A7658]">🐾</span>;
    case "gracias-mama":
      return <span className="text-sm text-[#D07A95]">❀</span>;
    case "mi-heroe-papa":
      return <span className="text-sm text-[#6E93AE]">★</span>;
    case "abuelos-inolvidables":
      return <span className="text-sm text-[#7E925F]">🌿</span>;
    case "nuestra-historia":
      return <span className="text-sm text-[#B06A7D]">♥</span>;
    case "feliz-cumpleanos":
      return <span className="text-sm text-[#D59A4A]">🎁</span>;
    case "gracias-por-existir":
      return <span className="text-sm text-[#C06F8A]">❀</span>;
    default:
      return <span className="text-sm text-[#B3173A]">♥</span>;
  }
}

function EnvelopeThumb({ template }: { template: Template }) {
  const dark = ["pedida-noviazgo", "perdoname", "cumpleanos-amor", "a-distancia", "gracias-mama", "mi-heroe-papa", "abuelos-inolvidables", "nuestra-historia", "feliz-cumpleanos", "gracias-por-existir", "siempre-en-mi-corazon", "huellitas-eternas"].includes(template.id);
  const ink = dark ? "#451328" : "#FFF7F8";
  const seal = template.id === "pedida-noviazgo" ? "#D4AE62" : "#EBC57F";
  return (
    <div className="relative mx-auto aspect-[1.65/1] w-full max-w-[280px]">
      <div className="absolute inset-0 rounded-[5px] shadow-[0_10px_20px_rgba(69,19,40,0.12)]" style={{ backgroundColor: template.envelopeColor }} />
      <svg viewBox="0 0 320 194" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 L160 118 L320 0" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <path d="M0 194 L160 104 L320 194" fill="rgba(0,0,0,0.06)" />
        <path d="M0 194 L160 104 L320 194" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        <path d="M2 2 L160 118 L318 2" fill="rgba(255,255,255,0.18)" />
      </svg>
      <div className="absolute left-1/2 top-[52%] z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="flex h-11 w-11 items-center justify-center rounded-full shadow-[0_4px_10px_rgba(40,16,8,0.25)]" style={{ background: `radial-gradient(circle at 35% 30%, #FBE7A8, ${seal} 45%, #B07A3A)` }}>
          <span className="text-sm text-[#A86A31]">{sealIcon(template.seal)}</span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-4 text-center">
        <p className="truncate px-3 font-hand text-sm leading-tight sm:text-base" style={{ color: ink, opacity: 0.9 }} title={template.sample.to}>
          <span style={{ opacity: 0.7 }}>Para: </span>{template.sample.to}
        </p>
      </div>
      <div className="absolute left-3 top-3">{motif(template)}</div>
    </div>
  );
}

export function TemplateCatalog({ templates, showNotes = false }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<TemplateCategory | "todas">("todas");
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const openTemplate = templates.find((t) => t.id === openId) || null;

  const filtered = useMemo(
    () => (activeCategory === "todas" ? templates : templates.filter((t) => t.category === activeCategory)),
    [templates, activeCategory]
  );

  useEffect(() => {
    if (openId) {
      closeRef.current?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpenId(null);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (lastTrigger.current) lastTrigger.current.focus();
  }, [openId]);

  const categories: { id: TemplateCategory | "todas"; label: string }[] = [
    { id: "todas", label: "Todas" },
    ...TEMPLATE_CATEGORIES,
  ];

  return (
    <>
      <div className="grid min-w-0 gap-5 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-6">
        <aside className="min-w-0 lg:sticky lg:top-24">
          <p className="text-sm font-bold tracking-[0.12em] text-[#891339] uppercase">Temáticas</p>
          <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              const count = cat.id === "todas" ? templates.length : templates.filter((t) => t.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={[
                    "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-left text-[13px] font-semibold transition-colors sm:min-h-11 sm:px-4 sm:text-sm lg:w-full lg:justify-between lg:rounded-2xl",
                    active
                      ? "border-[#C81443] bg-[#FFF4F6] text-[#891339]"
                      : "border-[#EADCDD] bg-white/80 text-[#67414B] hover:bg-[#FFF9FA] hover:text-[#451328]",
                  ].join(" ")}
                  aria-pressed={active}
                >
                  <span className="whitespace-nowrap">{cat.label}</span>
                  <span className={["rounded-full px-2 py-0.5 text-[11px] leading-none", active ? "bg-[#F7DCE2] text-[#891339]" : "bg-[#F7F0F1] text-[#7A6168]"].join(" ")}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm text-[#67414B]">
              Mostrando <span className="font-semibold text-[#451328]">{filtered.length}</span> {filtered.length === 1 ? "plantilla" : "plantillas"}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((template) => (
              <article
                key={template.id}
                className="flex flex-col rounded-[1.5rem] border border-[#EADCDD] bg-[#FFFDF9] p-5 shadow-[0_2px_10px_rgba(69,19,40,0.04)]"
              >
                <div className="rounded-[1.25rem] p-5" style={{ backgroundColor: template.paperColor }}>
                  <EnvelopeThumb template={template} />
                </div>

                <div className="mt-5 flex items-start justify-between gap-3">
                  <h2 className="font-display text-2xl leading-tight text-[#451328]">{template.name}</h2>
                  <span
                    className="mt-1 inline-block h-3 w-3 shrink-0 rounded-full ring-2 ring-white"
                    style={{ backgroundColor: template.envelopeColor }}
                    aria-label={`Color de plantilla: ${template.name}`}
                    title={template.name}
                  />
                </div>
                <p className="mt-2 text-base leading-7 text-[#67414B]">{template.shortDescription}</p>
                {showNotes && notes[template.id] && (
                  <p className="mt-2 text-sm leading-6 text-[#6A4F58]">{notes[template.id]}</p>
                )}

                <div className="mt-6 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTrigger.current = e.currentTarget;
                      setOpenId(template.id);
                    }}
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#D8B7C0] bg-white px-4 py-3 text-sm font-bold text-[#451328] transition-colors hover:bg-[#F7E5E6]"
                  >
                    {copy.templates.viewExample}
                  </button>
                  <Link
                    href={`/crear/${template.id}`}
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#C81443] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A10E35]"
                  >
                    {copy.templates.useTemplate}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {openTemplate && (
        <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={`Ejemplo: ${openTemplate.name}`}>
          <button type="button" className="absolute inset-0 bg-[#2A1520]/40" aria-label="Cerrar ejemplo" onClick={() => setOpenId(null)} />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] border border-[#ECDADF] bg-[#FFFDF9] p-5 shadow-[0_-10px_40px_rgba(42,21,32,0.18)] sm:bottom-6 sm:rounded-[2rem] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold tracking-[0.12em] text-[#891339] uppercase">Ejemplo</p>
                <h3 className="mt-2 font-display text-3xl tracking-[-0.02em] text-[#451328]">{openTemplate.name}</h3>
                <p className="mt-2 text-base leading-7 text-[#67414B]">{openTemplate.shortDescription}</p>
              </div>
              <button ref={closeRef} type="button" onClick={() => setOpenId(null)} className="min-h-11 rounded-full px-3 text-sm font-semibold text-[#67414B] hover:bg-[#F7E5E6]">
                Cerrar
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-[1.6rem] border border-[#ECDADF]">
              <div
                className="relative px-5 pb-5 pt-4"
                style={{ background: `linear-gradient(180deg, ${openTemplate.paperColor} 0%, #FFFDF9 72%)` }}
              >
                <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-[#8A6A73]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 shadow-sm">
                    <span aria-hidden="true">♪</span> Piano suave
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Se abre como un sobre sellado</span>
                </div>

                <div className="mt-4 grid items-center gap-4 sm:grid-cols-[190px_1fr]">
                  <div className="mx-auto w-full max-w-[170px] rounded-[1rem] bg-white/60 p-2.5 sm:max-w-[200px] sm:p-3">
                    <EnvelopeThumb template={openTemplate} />
                  </div>
                  <div className="rounded-[1rem] border border-[#F0E2DD] bg-white/90 p-4 shadow-sm">
                    <p className="font-hand text-xl text-[#891339]">Para: {openTemplate.sample.to}</p>
                    <p className="mt-2 font-display text-2xl leading-tight text-[#451328]">{openTemplate.sample.title}</p>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#3A252C]">{openTemplate.sample.message}</p>
                    <p className="mt-3 font-hand text-lg text-[#67414B]">{openTemplate.sample.from}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-end justify-center gap-2.5">
                  {DEMO_PHOTOS.slice(0, 3).map((photo, i) => (
                    <figure
                      key={photo.id}
                      className="w-1/3 max-w-[108px] rounded-[0.5rem] border-[3px] border-white bg-white shadow-[0_8px_18px_rgba(69,19,40,0.16)]"
                      style={{ transform: `rotate(${i === 1 ? 1.5 : -2}deg)` }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="eager"
                        className="h-16 w-full rounded-[0.3rem] object-cover sm:h-24"
                      />
                    </figure>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {DEMO_FEATURES.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-[#E6CFC8] bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[#67414B]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 z-10 -mx-5 -mb-5 mt-5 border-t border-[#EFE0DB] bg-[#FFFDF9]/95 px-5 py-3 backdrop-blur sm:static sm:mx-0 sm:mb-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/crear/${openTemplate.id}`}
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-[#C81443] px-6 py-3 text-base font-bold text-white hover:bg-[#A10E35]"
                >
                  Usar esta plantilla
                </Link>
                <Link
                  href={`/demo/${openTemplate.id}`}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#D8B7C0] bg-white px-6 py-3 text-base font-bold text-[#451328] hover:bg-[#F7E5E6]"
                >
                  Abrir la demo completa
                </Link>
              </div>
              <p className="mt-2 text-center text-[11px] leading-4 text-[#8A6A73] sm:mt-3 sm:text-xs">
                La demo se abre con el sobre sellado: fotos, música, contador y mensaje secreto incluidos.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
