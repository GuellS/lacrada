"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import Link from "next/link";
import type { TemplateId } from "@/config/templates";
import type { LetterDraft, ParticleStyle } from "@/lib/letter/types";
import { FONT_OPTIONS } from "@/lib/letter/types";
import { getTemplateContent } from "@/lib/letter/templates";
import { getTrackById, parseSpotifyEmbed, parseYouTubeEmbed } from "@/lib/letter/music";
import {
  getPalette,
  getParticleGlyphs,
  getWidget,
  WIDGET_COPY,
  type LetterPalette,
} from "@/lib/letter/experience";

export type SitePhoto = {
  id: string;
  url: string | null;
  caption?: string;
  pie?: string;
  orden?: number;
};

type Mode = "public" | "preview";

type Props = {
  draft: LetterDraft;
  templateId: string;
  photos: SitePhoto[];
  mode?: Mode;
  demo?: boolean;
};

const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

function formatDate(value: string) {
  if (!value) return "";
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return "";
  return `${d} de ${MONTHS[m - 1]} de ${y}`;
}

const ModeContext = createContext<Mode>("public");

export function LetterSite({ draft, templateId, photos, mode = "public", demo = false }: Props) {
  const palette = getPalette(draft.style?.theme);
  const font = FONT_OPTIONS.find((f) => f.id === draft.style?.font) ?? FONT_OPTIONS[0];
  const tContent = getTemplateContent((templateId as TemplateId) || draft.templateId);
  const recipient = draft.recipientName || "Para ti";
  const sender = draft.senderName || "";
  const title = draft.title || tContent.defaultTitle;
  const heroLine = draft.heroLine || tContent.defaultHeroLine;
  const message = draft.message || tContent.defaultMessage;
  const widget = getWidget(templateId || draft.templateId);
  const experience = draft.experience ?? { particles: "hearts" as ParticleStyle, interactive: true };

  const track = draft.music?.mode === "library" ? getTrackById(draft.music.trackId) : null;
  const spotify = draft.music?.mode === "spotify" ? parseSpotifyEmbed(draft.music.embedUrl) : null;
  const youtube = draft.music?.mode === "youtube" ? parseYouTubeEmbed(draft.music.embedUrl) : null;

  const [opened, setOpened] = useState(mode === "preview");
  const [secretOpen, setSecretOpen] = useState(false);
  const [lightbox, setLightbox] = useState<SitePhoto | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const reasons = draft.reasonsEnabled ? draft.reasons.filter((r) => r.trim()) : [];
  const timeline = draft.timelineEnabled
    ? draft.timeline.filter((t) => t.text?.trim() || t.date)
    : [];
  const dateLine = draft.startDate ? formatDate(draft.startDate) : "";
  const paragraphs = message.split(/\n{2,}/).filter((p) => p.trim());

  const cssVars = {
    "--accent": palette.accent,
    "--deep": palette.deep,
    "--soft": palette.soft,
    "--glow": palette.glow,
    "--ink": palette.ink,
    "--muted": palette.muted,
    "--surface": palette.surface,
  } as CSSProperties;

  function openSite() {
    setOpened(true);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }

  function backToCover() {
    setOpened(false);
    setSecretOpen(false);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }

  useEffect(() => {
    if (mode !== "public" || !opened || !track || !audioRef.current) return;
    void audioRef.current.play().catch(() => {
      // Autoplay can be blocked; the music dock lets the person start it.
    });
  }, [mode, opened, track]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  return (
    <ModeContext.Provider value={mode}>
      <div
        ref={scrollRef}
        data-site-scroll
        style={cssVars}
        className={[
          "letter-site w-full text-[var(--ink)]",
          mode === "preview"
            ? "relative max-h-[74vh] overflow-y-auto overflow-x-hidden overscroll-contain rounded-[1.6rem]"
            : "fixed inset-0 z-[60] overflow-y-auto bg-[#FFF8FA]",
        ].join(" ")}
      >
        {demo && (
          <div className="sticky top-0 z-50 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-b border-[#EADCDD] bg-[#FFFDF9]/95 px-3 py-2 text-[11px] font-semibold text-[#5A0F24] backdrop-blur sm:text-xs">
            <span className="rounded-full bg-[#B3173A] px-2 py-0.5 text-[0.6rem] font-extrabold tracking-[0.08em] text-white uppercase">
              Ejemplo
            </span>
            <span className="text-[#8A6A73]">Así se ve una carta terminada</span>
            <Link
              href={`/crear/${templateId}`}
              className="ml-1 rounded-full border border-[#D8B7C0] bg-white px-2.5 py-1 text-[11px] font-bold text-[#451328] hover:bg-[#F7E5E6]"
            >
              Crear la mía
            </Link>
          </div>
        )}
        <div className="relative" style={{ background: palette.gradient }}>
          <Ambient palette={palette} />
          <Particles style={experience.particles} palette={palette} />

          {!opened && (
            <Cover
              recipient={recipient}
              nickname={draft.nickname}
              heroLine={heroLine}
              sender={sender}
              palette={palette}
              fontClass={font.className}
              onOpen={openSite}
            />
          )}

          {opened && (
            <div className="relative z-10 pb-20">
              {mode === "preview" && (
                <div className="sticky top-2 z-40 mx-auto flex max-w-3xl justify-end px-4 pt-2">
                  <button
                    type="button"
                    onClick={backToCover}
                    className="rounded-full border border-white/70 bg-white/80 px-3 py-1.5 text-xs font-bold text-[#5A0F24] shadow-sm backdrop-blur"
                  >
                    Ver portada
                  </button>
                </div>
              )}

              {/* Intro */}
              <Section className="pt-6 sm:pt-10">
                <Reveal>
                  <p className="text-center text-[0.7rem] font-bold tracking-[0.32em] uppercase" style={{ color: palette.accent }}>
                    Una página hecha para {recipient}
                  </p>
                  <h1
                    className={`mx-auto mt-5 max-w-2xl break-words text-center text-[2.6rem] leading-[1.02] tracking-[-0.03em] sm:text-6xl ${font.className}`}
                    style={{ color: palette.deep }}
                  >
                    {title}
                  </h1>
                  {heroLine && (
                    <p className="mx-auto mt-5 max-w-xl text-center font-hand text-2xl leading-snug sm:text-3xl" style={{ color: palette.accent }}>
                      {heroLine}
                    </p>
                  )}
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                    {dateLine && (
                      <span
                        className="rounded-full px-4 py-1.5 text-sm font-semibold"
                        style={{ backgroundColor: palette.soft, color: palette.deep }}
                      >
                        Juntos desde el {dateLine}
                      </span>
                    )}
                    {draft.nickname && (
                      <span
                        className="rounded-full border px-4 py-1.5 text-sm font-semibold"
                        style={{ borderColor: palette.soft, color: palette.muted }}
                      >
                        {draft.nickname}
                      </span>
                    )}
                  </div>
                </Reveal>

                <Reveal delay={120}>
                  <div
                    className="relative mx-auto mt-10 max-w-2xl overflow-hidden rounded-[2rem] border bg-white/80 p-6 shadow-[0_24px_60px_rgba(60,15,35,0.10)] backdrop-blur-sm sm:p-10"
                    style={{ borderColor: palette.soft }}
                  >
                    <span
                      className="absolute -top-8 -right-6 font-display text-[9rem] leading-none opacity-[0.06]"
                      style={{ color: palette.deep }}
                      aria-hidden="true"
                    >
                      ♥
                    </span>
                    <div className="relative space-y-5 text-[1.06rem] leading-8">
                      {paragraphs.length > 0 ? (
                        paragraphs.map((p, i) => (
                          <p key={i} className="whitespace-pre-line">
                            {p}
                          </p>
                        ))
                      ) : (
                        <p className="whitespace-pre-line">{message}</p>
                      )}
                    </div>
                    <div className="relative mt-8 border-t pt-5" style={{ borderColor: palette.soft }}>
                      <p className="font-hand text-2xl" style={{ color: palette.muted }}>
                        {tContent.closing}
                      </p>
                      {sender && (
                        <p className="mt-1 font-hand text-4xl" style={{ color: palette.accent }}>
                          {sender}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>

                <ScrollHint palette={palette} />
              </Section>

              {/* Reasons */}
              {reasons.length > 0 && (
                <Section>
                  <SectionTitle
                    palette={palette}
                    eyebrow="Las razones"
                    title="Por todo esto te elijo"
                    fontClass={font.className}
                  />
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {reasons.map((reason, i) => (
                      <Reveal key={i} delay={i * 60}>
                        <div
                          className="group relative h-full overflow-hidden rounded-[1.6rem] border bg-white/75 p-6 shadow-[0_10px_30px_rgba(60,15,35,0.06)] transition-transform duration-300 hover:-translate-y-1"
                          style={{ borderColor: palette.soft }}
                        >
                          <span
                            className="absolute right-4 top-2 font-display text-6xl opacity-10"
                            style={{ color: palette.accent }}
                            aria-hidden="true"
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-lg"
                            style={{ backgroundColor: palette.soft, color: palette.accent }}
                            aria-hidden="true"
                          >
                            ♥
                          </span>
                          <p className="mt-4 text-[1.02rem] leading-7">{reason}</p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </Section>
              )}

              {/* Timeline */}
              {timeline.length > 0 && (
                <Section>
                  <SectionTitle
                    palette={palette}
                    eyebrow="Nuestra historia"
                    title="Momentos que guardo"
                    fontClass={font.className}
                  />
                  <div className="relative mt-10">
                    <div
                      className="absolute left-[19px] top-0 h-full w-[2px] sm:left-1/2 sm:-translate-x-1/2"
                      style={{ background: `linear-gradient(180deg, ${palette.glow}, transparent)` }}
                      aria-hidden="true"
                    />
                    <div className="space-y-7">
                      {timeline.map((item, i) => (
                        <Reveal key={item.id} delay={i * 70}>
                          <div className={["relative flex gap-5 sm:w-1/2", i % 2 === 0 ? "sm:pr-10" : "sm:ml-auto sm:flex-row-reverse sm:pl-10"].join(" ")}>
                            <span
                              className="relative z-10 mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 bg-white text-sm shadow"
                              style={{ borderColor: palette.soft, color: palette.accent }}
                              aria-hidden="true"
                            >
                              ♥
                            </span>
                            <div
                              className="flex-1 rounded-[1.4rem] border bg-white/80 p-5 shadow-[0_10px_26px_rgba(60,15,35,0.06)]"
                              style={{ borderColor: palette.soft }}
                            >
                              {item.date && (
                                <p className="text-xs font-bold tracking-[0.12em] uppercase" style={{ color: palette.accent }}>
                                  {formatDate(item.date)}
                                </p>
                              )}
                              <p className="mt-1 text-[1rem] leading-7">{item.text}</p>
                            </div>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                </Section>
              )}

              {/* Gallery */}
              {photos.length > 0 && (
                <Section>
                  <SectionTitle
                    palette={palette}
                    eyebrow="Recuerdos"
                    title="Pedacitos de nuestra vida"
                    fontClass={font.className}
                  />
                  <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6">
                    {photos.map((photo, i) => {
                      const featured = i === 0 && photos.length > 2;
                      return (
                        <Reveal key={photo.id} delay={i * 50} className={featured ? "col-span-2 sm:col-span-2" : ""}>
                          <button
                            type="button"
                            onClick={() => photo.url && setLightbox(photo)}
                            className="group block w-full text-left"
                            aria-label={photo.caption || photo.pie || "Ampliar recuerdo"}
                          >
                            <figure
                              className="relative overflow-hidden rounded-[1.2rem] border-[6px] border-white bg-[#f6eef0] shadow-[0_14px_34px_rgba(60,15,35,0.14)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-0"
                              style={{ transform: `rotate(${i % 2 === 0 ? -1.6 : 1.4}deg)` }}
                            >
                              {photo.url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={photo.url}
                                  alt={photo.caption || photo.pie || "Recuerdo"}
                                  loading="lazy"
                                  className={featured ? "h-64 w-full object-cover sm:h-80" : "h-44 w-full object-cover sm:h-56"}
                                />
                              ) : (
                                <div className="grid h-44 w-full place-items-center text-sm sm:h-56" style={{ color: palette.muted }}>
                                  Foto
                                </div>
                              )}
                              <span
                                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                                style={{ background: `linear-gradient(180deg, transparent 55%, ${palette.deep}22)` }}
                                aria-hidden="true"
                              />
                            </figure>
                            {(photo.caption || photo.pie) && (
                              <figcaption className="mt-2 px-1 font-hand text-lg leading-snug" style={{ color: palette.muted }}>
                                {photo.caption || photo.pie}
                              </figcaption>
                            )}
                          </button>
                        </Reveal>
                      );
                    })}
                  </div>
                </Section>
              )}

              {/* Interactive widget */}
              {experience.interactive && (
                <Section>
                  <Reveal>
                    <Widget
                      kind={widget}
                      palette={palette}
                      startDate={draft.startDate}
                      fontClass={font.className}
                    />
                  </Reveal>
                </Section>
              )}

              {/* Secret */}
              {draft.secretEnabled && draft.secretMessage?.trim() && (
                <Section>
                  <Reveal>
                    <div
                      className="relative overflow-hidden rounded-[2rem] border p-7 text-center shadow-[0_20px_50px_rgba(60,15,35,0.10)] sm:p-10"
                      style={{ borderColor: palette.soft, background: `${palette.surface}` }}
                    >
                      <div
                        className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full opacity-30 blur-2xl"
                        style={{ background: palette.glow }}
                        aria-hidden="true"
                      />
                      {!secretOpen ? (
                        <>
                          <span
                            className="mx-auto grid h-16 w-16 place-items-center rounded-full text-2xl shadow-lg"
                            style={{
                              background: `radial-gradient(circle at 35% 30%, ${palette.glow}, ${palette.accent} 60%, ${palette.deep})`,
                              color: "#FFF6F8",
                            }}
                            aria-hidden="true"
                          >
                            ✉
                          </span>
                          <p className="mt-5 text-[0.7rem] font-bold tracking-[0.3em] uppercase" style={{ color: palette.accent }}>
                            Un secreto entre nosotros
                          </p>
                          <h2 className={`mt-2 text-3xl ${font.className}`} style={{ color: palette.deep }}>
                            Se guardó algo para el final
                          </h2>
                          <button
                            type="button"
                            onClick={() => setSecretOpen(true)}
                            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full px-8 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.02]"
                            style={{ backgroundColor: palette.accent }}
                          >
                            Abrir el mensaje
                          </button>
                        </>
                      ) : (
                        <div style={{ animation: "lacrada-pop .5s ease-out both" }}>
                          <p className="text-[0.7rem] font-bold tracking-[0.3em] uppercase" style={{ color: palette.accent }}>
                            Solo para ti
                          </p>
                          <p className={`mt-4 whitespace-pre-line break-words text-2xl leading-relaxed ${font.className}`} style={{ color: palette.deep }}>
                            {draft.secretMessage}
                          </p>
                        </div>
                      )}
                    </div>
                  </Reveal>
                </Section>
              )}

              {/* Closing */}
              <Section className="pb-16">
                <Reveal>
                  <div className="text-center">
                    <span className="text-3xl" style={{ color: palette.accent }} aria-hidden="true">
                      ♥
                    </span>
                    <p className="mx-auto mt-4 max-w-xl font-hand text-3xl leading-snug" style={{ color: palette.muted }}>
                      {tContent.closing}
                    </p>
                    {sender && (
                      <p className={`mt-2 break-words text-5xl ${font.className}`} style={{ color: palette.deep }}>
                        {sender}
                      </p>
                    )}
                    <p className="mt-8 text-sm" style={{ color: palette.muted }}>
                      Gracias por llegar hasta aquí. Esta página se queda contigo.
                    </p>
                    {mode === "public" && (
                      <p className="mt-10 text-[0.7rem] font-semibold tracking-[0.18em] uppercase" style={{ color: `${palette.muted}99` }}>
                        Hecha con{" "}
                        <Link href="/" className="underline underline-offset-4">
                          Lacrada
                        </Link>
                      </p>
                    )}
                  </div>
                </Reveal>
              </Section>
            </div>
          )}

          {/* Music dock */}
          {opened && (track || spotify || youtube) && (
            <MusicDock
              palette={palette}
              mode={mode}
              trackName={track?.name}
              trackUrl={track?.url}
              spotify={spotify}
              youtube={youtube}
              audioRef={audioRef}
            />
          )}

          {/* Lightbox */}
          {lightbox && (
            <div
              className={[
                "z-50 flex items-center justify-center bg-[#1c0d14]/75 p-4 backdrop-blur-sm",
                mode === "preview" ? "absolute inset-0" : "fixed inset-0",
              ].join(" ")}
              role="dialog"
              aria-modal="true"
              aria-label="Recuerdo ampliado"
              onClick={() => setLightbox(null)}
            >
              <div className="max-h-full w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
                <figure className="overflow-hidden rounded-[1.5rem] border-8 border-white bg-white shadow-2xl">
                  {lightbox.url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={lightbox.url} alt={lightbox.caption || lightbox.pie || "Recuerdo"} className="max-h-[70vh] w-full object-contain" />
                  )}
                  {(lightbox.caption || lightbox.pie) && (
                    <figcaption className="px-4 py-3 text-center font-hand text-xl text-[#5A0F24]">
                      {lightbox.caption || lightbox.pie}
                    </figcaption>
                  )}
                </figure>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="mx-auto mt-4 block rounded-full bg-white/90 px-5 py-2 text-sm font-bold text-[#5A0F24]"
                >
                  Cerrar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModeContext.Provider>
  );
}

/* ------------------------------------------------------------------ */

function Cover({
  recipient,
  nickname,
  heroLine,
  sender,
  palette,
  fontClass,
  onOpen,
}: {
  recipient: string;
  nickname: string;
  heroLine: string;
  sender: string;
  palette: LetterPalette;
  fontClass: string;
  onOpen: () => void;
}) {
  const mode = useContext(ModeContext);
  return (
    <div
      className={[
        "relative z-10 flex flex-col items-center justify-center px-5 py-14",
        mode === "preview" ? "min-h-[560px]" : "min-h-[100svh] sm:py-20",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -left-24 top-10 h-64 w-64 rounded-full opacity-50 blur-3xl"
          style={{ background: palette.glow }}
        />
        <div
          className="absolute -right-20 bottom-10 h-72 w-72 rounded-full opacity-40 blur-3xl"
          style={{ background: palette.soft }}
        />
      </div>

      <div className="relative z-10 w-full max-w-lg text-center">
        <p className="text-[0.68rem] font-bold tracking-[0.34em] uppercase" style={{ color: palette.accent }}>
          Tienes una página esperándote
        </p>

        <div className="relative mx-auto mt-8 w-full max-w-[290px]" style={{ animation: "lacrada-sway 7s ease-in-out infinite" }}>
          <div
            className="relative aspect-[4/3] w-full rounded-[1.4rem] border shadow-[0_26px_60px_rgba(60,15,35,0.22)]"
            style={{
              background: `linear-gradient(160deg, #FFFFFF 0%, ${palette.soft} 100%)`,
              borderColor: "#FFFFFF",
            }}
          >
            <div
              className="absolute inset-x-0 top-0 h-[62%] rounded-t-[1.4rem]"
              style={{
                background: `linear-gradient(180deg, #FFFFFF 0%, ${palette.soft} 100%)`,
                clipPath: "polygon(0 0, 100% 0, 50% 72%)",
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 top-[30%] rounded-b-[1.4rem]"
              style={{
                background: `linear-gradient(200deg, transparent 30%, ${palette.soft} 100%)`,
                clipPath: "polygon(0 100%, 100% 100%, 100% 25%, 50% 68%, 0 25%)",
                opacity: 0.9,
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={onOpen}
              className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-3xl text-white shadow-[0_12px_26px_rgba(90,15,36,0.4)] transition-transform duration-300 hover:scale-105 active:scale-95"
              style={{
                background: `radial-gradient(circle at 34% 28%, ${palette.glow}, ${palette.accent} 58%, ${palette.deep})`,
              }}
              aria-label="Abrir la página"
            >
              <span style={{ animation: "lacrada-soft-pulse 2.4s ease-in-out infinite" }}>♥</span>
            </button>
          </div>
        </div>

        <p className="mt-8 font-hand text-2xl" style={{ color: palette.muted }}>
          Para:
        </p>
        <h1 className={`mt-1 break-words text-5xl leading-none tracking-[-0.03em] sm:text-6xl ${fontClass}`} style={{ color: palette.deep }}>
          {recipient}
        </h1>
        {nickname && (
          <p className="mt-2 text-base" style={{ color: palette.muted }}>
            {nickname}
          </p>
        )}
        <p className="mx-auto mt-5 max-w-md font-hand text-2xl leading-snug" style={{ color: palette.accent }}>
          {heroLine}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="mt-8 inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-9 text-base font-bold text-white shadow-[0_16px_36px_rgba(90,15,36,0.24)] transition-transform hover:scale-[1.02] active:scale-95"
          style={{ backgroundColor: palette.accent }}
        >
          Abrir mi página <span aria-hidden="true">♥</span>
        </button>

        {sender && (
          <p className="mt-5 text-sm" style={{ color: palette.muted }}>
            Hecha por {sender}
          </p>
        )}
        <p className="mt-1 text-xs" style={{ color: `${palette.muted}AA` }}>
          Se abre solo cuando tú quieras.
        </p>
      </div>
    </div>
  );
}

function Ambient({ palette }: { palette: LetterPalette }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -left-32 top-1/3 h-80 w-80 rounded-full opacity-30 blur-[90px]"
        style={{ background: palette.glow }}
      />
      <div
        className="absolute -right-24 top-2/3 h-72 w-72 rounded-full opacity-25 blur-[90px]"
        style={{ background: palette.accent }}
      />
    </div>
  );
}

function Particles({ style, palette }: { style: ParticleStyle; palette: LetterPalette }) {
  const glyphs = getParticleGlyphs(style);
  const items = useMemo(
    () =>
      glyphs.length === 0
        ? []
        : Array.from({ length: 18 }, (_, i) => ({
            left: (i * 53 + 9) % 100,
            top: 35 + ((i * 29) % 60),
            delay: (i % 9) * 1.2,
            duration: 11 + (i % 7) * 1.6,
            size: 12 + (i % 5) * 6,
            glyph: glyphs[i % glyphs.length],
            sway: i % 2 === 0 ? 30 : -30,
            opacity: 0.25 + (i % 4) * 0.12,
          })),
    [glyphs]
  );

  if (items.length === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((item, i) => (
        <span
          key={i}
          className="absolute select-none"
          style={{
            left: `${item.left}%`,
            top: `${item.top}%`,
            fontSize: `${item.size}px`,
            color: palette.accent,
            opacity: item.opacity,
            animation: `lacrada-drift ${item.duration}s linear ${item.delay}s infinite`,
            "--sway": `${item.sway}px`,
          } as CSSProperties}
        >
          {item.glyph}
        </span>
      ))}
    </div>
  );
}

function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16 ${className}`}>
      {children}
    </section>
  );
}

function SectionTitle({
  palette,
  eyebrow,
  title,
  fontClass,
}: {
  palette: LetterPalette;
  eyebrow: string;
  title: string;
  fontClass: string;
}) {
  return (
    <Reveal>
      <div className="text-center">
        <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase" style={{ color: palette.accent }}>
          {eyebrow}
        </p>
        <h2 className={`mt-3 break-words text-4xl leading-tight tracking-[-0.02em] sm:text-5xl ${fontClass}`} style={{ color: palette.deep }}>
          {title}
        </h2>
      </div>
    </Reveal>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const mode = useContext(ModeContext);
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(mode === "preview");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (mode === "preview" || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mode]);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function ScrollHint({ palette }: { palette: LetterPalette }) {
  return (
    <div className="mt-10 flex flex-col items-center gap-1 text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: `${palette.muted}BB` }}>
      Desliza para descubrir
      <span style={{ animation: "lacrada-bounce 1.8s ease-in-out infinite" }} aria-hidden="true">
        ↓
      </span>
    </div>
  );
}

/* ------------------------- interactive widgets -------------------- */

function Widget({
  kind,
  palette,
  startDate,
  fontClass,
}: {
  kind: ReturnType<typeof getWidget>;
  palette: LetterPalette;
  startDate: string;
  fontClass: string;
}) {
  const copy = WIDGET_COPY[kind];
  return (
    <div
      className="relative overflow-hidden rounded-[2rem] border p-7 text-center shadow-[0_18px_44px_rgba(60,15,35,0.09)] sm:p-10"
      style={{ borderColor: palette.soft, background: palette.surface }}
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-25 blur-2xl"
        style={{ background: palette.glow }}
        aria-hidden="true"
      />
      <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase" style={{ color: palette.accent }}>
        {copy.eyebrow}
      </p>
      <h2 className={`mt-3 text-3xl leading-tight sm:text-4xl ${fontClass}`} style={{ color: palette.deep }}>
        {copy.title}
      </h2>
      <p className="mx-auto mt-3 max-w-lg text-[1rem] leading-7" style={{ color: palette.muted }}>
        {copy.body}
      </p>
      <div className="mt-7">
        {kind === "hearts" && <HeartWidget palette={palette} />}
        {kind === "proposal" && <ProposalWidget palette={palette} />}
        {kind === "candles" && <CandlesWidget palette={palette} />}
        {kind === "distance" && <DistanceWidget palette={palette} startDate={startDate} />}
        {kind === "hug" && <HugWidget palette={palette} />}
      </div>
    </div>
  );
}

function FloatingHeart({ palette, left, delay }: { palette: LetterPalette; left: number; delay: number }) {
  return (
    <span
      className="pointer-events-none absolute bottom-10 text-2xl"
      style={{
        left: `${left}%`,
        color: palette.accent,
        animation: `lacrada-rise-heart 1.6s ease-out ${delay}ms forwards`,
      }}
      aria-hidden="true"
    >
      ♥
    </span>
  );
}

function HeartWidget({ palette }: { palette: LetterPalette }) {
  const [count, setCount] = useState(0);
  const [bursts, setBursts] = useState<number[]>([]);
  const idRef = useRef(0);
  const goal = 5;

  function tap() {
    idRef.current += 1;
    const id = idRef.current;
    setCount((c) => c + 1);
    setBursts((b) => [...b.slice(-8), id]);
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 bottom-12 h-24">
        {bursts.map((id, i) => (
          <FloatingHeart key={id} palette={palette} left={45 + ((i % 5) - 2) * 8} delay={0} />
        ))}
      </div>
      <button
        type="button"
        onClick={tap}
        className="relative mx-auto grid h-32 w-32 place-items-center rounded-full text-5xl text-white shadow-[0_18px_40px_rgba(90,15,36,0.24)] transition-transform active:scale-90"
        style={{ background: `radial-gradient(circle at 35% 30%, ${palette.glow}, ${palette.accent} 62%, ${palette.deep})` }}
        aria-label="Tocar el corazón"
      >
        <span style={{ animation: "lacrada-soft-pulse 2.2s ease-in-out infinite" }}>♥</span>
        <span className="absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full bg-white text-sm font-extrabold shadow" style={{ color: palette.accent }}>
          {count}
        </span>
      </button>
      <p className="mt-4 text-sm font-semibold" style={{ color: palette.muted }}>
        {count === 0 && "Toca el corazón para empezar."}
        {count > 0 && count < goal && `Te faltan ${goal - count} toques para llenarlo.`}
        {count >= goal && "Corazón lleno. Y todavía me queda mucho más para ti."}
      </p>
    </div>
  );
}

function ProposalWidget({ palette }: { palette: LetterPalette }) {
  const [answer, setAnswer] = useState<string | null>(null);
  return (
    <div className="relative">
      {answer ? (
        <div style={{ animation: "lacrada-pop .5s ease-out both" }}>
          <p className="text-4xl" aria-hidden="true">
            💗
          </p>
          <p className="mt-3 font-display text-2xl" style={{ color: palette.deep }}>
            Entonces sí. Contigo, sí.
          </p>
          <p className="mt-2 text-sm" style={{ color: palette.muted }}>
            Gracias por decir «{answer}». Ahora empieza lo bonito.
          </p>
        </div>
      ) : (
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setAnswer("Sí, quiero")}
            className="min-h-12 rounded-full px-8 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: palette.accent }}
          >
            Sí, quiero
          </button>
          <button
            type="button"
            onClick={() => setAnswer("Sí, mil veces")}
            className="min-h-12 rounded-full border bg-white px-8 text-base font-bold transition-transform hover:scale-[1.02]"
            style={{ borderColor: palette.glow, color: palette.deep }}
          >
            Sí, mil veces
          </button>
        </div>
      )}
    </div>
  );
}

function CandlesWidget({ palette }: { palette: LetterPalette }) {
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const allOut = candles.every((c) => !c);
  return (
    <div>
      <div className="mx-auto flex max-w-sm items-end justify-center gap-2">
        {candles.map((lit, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCandles((prev) => prev.map((c, idx) => (idx === i ? false : c)))}
            className="group flex flex-col items-center"
            aria-label={lit ? `Soplar vela ${i + 1}` : `Vela ${i + 1} apagada`}
          >
            <span
              className="h-3 w-3 rounded-full transition-all duration-300"
              style={{
                background: lit ? "radial-gradient(circle at 40% 35%, #FFE8A3, #F5A623 60%, #D97706)" : "transparent",
                boxShadow: lit ? "0 0 14px 4px rgba(245,166,35,0.55)" : "none",
                transform: lit ? "translateY(0)" : "translateY(2px) scale(0.5)",
              }}
              aria-hidden="true"
            />
            <span className="mt-1 h-16 w-3 rounded-sm" style={{ background: `linear-gradient(180deg, ${palette.glow}, ${palette.accent})` }} />
          </button>
        ))}
      </div>
      <div
        className="mx-auto mt-3 h-6 w-64 rounded-t-[999px]"
        style={{ background: `linear-gradient(180deg, ${palette.soft}, ${palette.accent})` }}
        aria-hidden="true"
      />
      <div className="mx-auto h-10 w-72 rounded-b-[1rem]" style={{ background: palette.soft }} aria-hidden="true" />
      <p className="mt-5 text-sm font-semibold" style={{ color: palette.muted }}>
        {allOut ? "Deseo pedido. Ojalá se cumpla, y ojalá sea contigo." : "Toca cada vela para soplarla."}
      </p>
    </div>
  );
}

function DistanceWidget({ palette, startDate }: { palette: LetterPalette; startDate: string }) {
  const [hugs, setHugs] = useState(0);
  const [bursts, setBursts] = useState<number[]>([]);
  const [days, setDays] = useState<number | null>(null);
  const idRef = useRef(0);

  useEffect(() => {
    const id = window.setTimeout(() => {
      if (!startDate) {
        setDays(null);
        return;
      }
      const start = new Date(`${startDate}T00:00:00`);
      if (Number.isNaN(start.getTime())) {
        setDays(null);
        return;
      }
      setDays(Math.max(1, Math.round((Date.now() - start.getTime()) / 86_400_000)));
    }, 0);
    return () => window.clearTimeout(id);
  }, [startDate]);

  function sendHug() {
    idRef.current += 1;
    setHugs((h) => h + 1);
    setBursts((b) => [...b.slice(-8), idRef.current]);
  }

  return (
    <div className="relative">
      <div className="mx-auto flex max-w-md items-center justify-between">
        <div className="text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full text-2xl" style={{ backgroundColor: palette.soft, color: palette.accent }} aria-hidden="true">
            ♥
          </span>
          <p className="mt-2 text-xs font-semibold" style={{ color: palette.muted }}>
            Yo
          </p>
        </div>
        <div className="relative mx-2 flex-1">
          <div className="h-[2px] w-full" style={{ background: `repeating-linear-gradient(90deg, ${palette.glow} 0 8px, transparent 8px 16px)` }} />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl" style={{ color: palette.accent }} aria-hidden="true">
            ♥
          </span>
        </div>
        <div className="text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full text-2xl" style={{ backgroundColor: palette.soft, color: palette.accent }} aria-hidden="true">
            ♥
          </span>
          <p className="mt-2 text-xs font-semibold" style={{ color: palette.muted }}>
            Tú
          </p>
        </div>
      </div>

      {days && (
        <p className="mt-6 text-sm font-semibold" style={{ color: palette.muted }}>
          {days.toLocaleString("es")} días queriéndote, incluso de lejos.
        </p>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-16 h-20">
        {bursts.map((id, i) => (
          <FloatingHeart key={id} palette={palette} left={38 + (i % 5) * 6} delay={0} />
        ))}
      </div>

      <button
        type="button"
        onClick={sendHug}
        className="mt-4 min-h-12 rounded-full px-7 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-95"
        style={{ backgroundColor: palette.accent }}
      >
        Enviar un abrazo {hugs > 0 ? `(${hugs})` : ""}
      </button>
    </div>
  );
}

function HugWidget({ palette }: { palette: LetterPalette }) {
  const [holding, setHolding] = useState(false);
  return (
    <div>
      <div className="relative mx-auto grid h-36 w-36 place-items-center">
        <span
          className="absolute inset-0 rounded-full opacity-30"
          style={{
            background: `radial-gradient(circle, ${palette.soft}, transparent 70%)`,
            animation: holding ? "lacrada-soft-pulse 2s ease-in-out infinite" : "none",
          }}
          aria-hidden="true"
        />
        <span className="text-6xl" style={{ color: palette.accent }} aria-hidden="true">
          {holding ? "🫂" : "🤍"}
        </span>
      </div>
      <button
        type="button"
        onClick={() => setHolding((v) => !v)}
        className="mt-2 min-h-12 rounded-full px-7 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.02]"
        style={{ backgroundColor: palette.accent }}
      >
        {holding ? "Sigo aquí" : "Dame un abrazo"}
      </button>
      {holding && (
        <p className="mx-auto mt-4 max-w-md text-sm leading-6" style={{ color: palette.muted, animation: "lacrada-pop .4s ease-out both" }}>
          Sin excusas y sin prisa. Te escucho, te cuido y quiero hacer las cosas mejor contigo.
        </p>
      )}
    </div>
  );
}

/* ----------------------------- music ------------------------------ */

function MusicDock({
  palette,
  mode,
  trackName,
  trackUrl,
  spotify,
  youtube,
  audioRef,
}: {
  palette: LetterPalette;
  mode: Mode;
  trackName?: string;
  trackUrl?: string;
  spotify: string | null;
  youtube: string | null;
  audioRef: RefObject<HTMLAudioElement | null>;
}) {
  const [playing, setPlaying] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [audioRef]);

  function toggleAudio() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play().catch(() => {});
      setPlaying(true);
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      {trackUrl && (
        <audio
          ref={audioRef}
          src={trackUrl}
          loop
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="hidden"
        />
      )}

      <div
        className={[
          "z-40 flex flex-col items-end gap-2",
          mode === "preview" ? "sticky bottom-3 mr-3 ml-auto w-fit" : "fixed bottom-4 right-4",
        ].join(" ")}
      >
        {panelOpen && (spotify || youtube) && (
          <div className="w-[min(90vw,340px)] overflow-hidden rounded-2xl bg-white/95 p-2 shadow-2xl ring-1 ring-black/10 backdrop-blur">
            {spotify && (
              <iframe
                src={spotify}
                className="h-[152px] w-full rounded-xl"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Spotify"
              />
            )}
            {youtube && (
              <iframe
                src={youtube}
                className="aspect-video w-full rounded-xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                title="YouTube"
              />
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            if (trackUrl) toggleAudio();
            else setPanelOpen((v) => !v);
          }}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold text-white shadow-[0_10px_24px_rgba(60,15,35,0.25)] backdrop-blur"
          style={{ backgroundColor: `${palette.deep}E6` }}
          aria-label={trackUrl ? (playing ? "Pausar música" : "Reproducir música") : "Abrir música"}
        >
          <span aria-hidden="true">{trackUrl && playing ? "❚❚" : "♫"}</span>
          <span className="max-w-[9rem] truncate">{trackName || "Música"}</span>
        </button>
      </div>
    </>
  );
}
