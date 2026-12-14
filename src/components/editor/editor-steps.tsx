"use client";

import { useRef, useState } from "react";
import type { LetterDraft, PhotoItem, TimelineItem } from "@/lib/letter/types";
import { THEME_OPTIONS, FONT_OPTIONS } from "@/lib/letter/types";
import { PARTICLE_OPTIONS } from "@/lib/letter/experience";
import { MUSIC_LIBRARY, parseSpotifyEmbed, parseYouTubeEmbed } from "@/lib/letter/music";

type UpdateFn = <K extends keyof LetterDraft>(key: K, value: LetterDraft[K]) => void;

export function StepPersonas({
  draft,
  onChange,
}: {
  draft: LetterDraft;
  onChange: UpdateFn;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl tracking-[-0.02em] text-wine">¿Para quién es esta carta?</h2>
      <p className="mt-2 text-base leading-7 text-ink-muted">Empieza con lo básico. Siempre puedes cambiarlo después.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Tu nombre" hint="Quien envía la carta">
          <input className={inputClass} value={draft.senderName} onChange={(e) => onChange("senderName", e.target.value)} placeholder="Ej. Ana" maxLength={60} />
        </Field>
        <Field label="Nombre de la persona" hint="Quien recibe la carta">
          <input className={inputClass} value={draft.recipientName} onChange={(e) => onChange("recipientName", e.target.value)} placeholder="Ej. Daniel" maxLength={60} />
        </Field>
        <Field label="Apodo o forma cariñosa (opcional)" hint="Ej. Mi vida, amor, cielo">
          <input className={inputClass} value={draft.nickname} onChange={(e) => onChange("nickname", e.target.value)} placeholder="Ej. Mi persona favorita" maxLength={60} />
        </Field>
        <Field label="¿Cuándo empezó su historia?" hint="Opcional, para mostrar la fecha en la carta">
          <input className={inputClass} type="date" value={draft.startDate} onChange={(e) => onChange("startDate", e.target.value)} />
        </Field>
      </div>
    </div>
  );
}

export function StepMensaje({
  draft,
  onChange,
  suggestions,
  onApplySuggestion,
}: {
  draft: LetterDraft;
  onChange: UpdateFn;
  suggestions: { label: string; title: string; message: string }[];
  onApplySuggestion: (index: number) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl tracking-[-0.02em] text-wine">Escribe tu carta</h2>
      <p className="mt-2 text-base leading-7 text-ink-muted">No tiene que ser perfecto. Tiene que sonar a ti.</p>

      <div className="mt-5">
        <p className="text-sm font-semibold text-wine">Textos sugeridos</p>
        <p className="mt-1 text-sm text-ink-muted">Úsalos como punto de partida y cámbialos a tu manera (puedes escribir con “tú” o con “vos”).</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => onApplySuggestion(i)}
              className="min-h-10 rounded-full border border-[#D8B7C0] bg-white px-4 text-sm font-semibold text-wine hover:bg-rose-soft/50"
            >
              Usar “{s.label}”
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-5">
        <Field label="Título de la carta">
          <input className={inputClass} value={draft.title} onChange={(e) => onChange("title", e.target.value)} placeholder="Ej. Un año más contigo" maxLength={80} />
        </Field>
        <Field label="Tu mensaje" hint="Tip: puedes usar saltos de línea para separar párrafos.">
          <textarea
            className={`${inputClass} min-h-[220px] resize-y leading-7`}
            value={draft.message}
            onChange={(e) => onChange("message", e.target.value)}
            placeholder="Escribe aquí lo que quieres decir..."
            maxLength={3000}
          />
          <p className="mt-2 text-xs text-ink-muted">{draft.message.length}/3000</p>
        </Field>
      </div>
    </div>
  );
}

export function StepFotos({
  draft,
  onPick,
  onMove,
  onRemove,
  onCaption,
  onCrop,
  error,
}: {
  draft: LetterDraft;
  onPick: (files: FileList | null) => void | Promise<void>;
  onMove: (id: string, dir: -1 | 1) => void;
  onRemove: (id: string) => void;
  onCaption: (id: string, caption: string) => void;
  onCrop: (id: string, dataUrl: string, width: number, height: number) => void;
  error: string | null;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [cropPhotoId, setCropPhotoId] = useState<string | null>(null);
  const cropPhoto = draft.photos.find((p) => p.id === cropPhotoId) ?? null;

  return (
    <div>
      <h2 className="font-display text-3xl tracking-[-0.02em] text-wine">Fotos y recuerdos</h2>
      <p className="mt-2 text-base leading-7 text-ink-muted">
        Agrega fotos con un pie de foto. Se comprimen automáticamente para que carguen rápido.
      </p>

      <div className="mt-6 rounded-[1.25rem] border border-dashed border-[#D8B7C0] bg-rose-soft/30 p-5 text-center">
        <p className="font-semibold text-wine">Agrega tus fotos</p>
        <p className="mt-1 text-sm text-ink-muted">JPG, PNG o WebP. Puedes reordenarlas, recortarlas y agregar un pie de foto.</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="min-h-12 rounded-full bg-seal px-6 text-base font-bold text-white hover:bg-seal-dark"
          >
            Elegir fotos
          </button>
          <span className="text-sm text-ink-muted">{draft.photos.length} fotos (Esencial: hasta 5 · Especial: hasta 15)</span>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          className="hidden"
          onChange={(e) => {
            void onPick(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {error && <p className="mt-3 text-sm text-seal">{error}</p>}

      {draft.photos.length === 0 ? (
        <p className="mt-6 text-sm text-ink-muted">Todavía no has agregado fotos. (Este paso es opcional).</p>
      ) : (
        <div className="mt-6 space-y-4">
          {draft.photos.map((photo, index) => (
            <div key={photo.id} className="rounded-[1.25rem] border border-[#ECDADF] bg-white p-4">
              <div className="flex gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.dataUrl} alt={photo.caption || `Foto ${index + 1}`} className="h-28 w-28 shrink-0 rounded-xl object-cover bg-rose-soft" />
                <div className="min-w-0 flex-1">
                  <label className="block text-sm font-semibold text-wine">Pie de foto</label>
                  <input
                    className={`${inputClass} mt-2`}
                    value={photo.caption}
                    onChange={(e) => onCaption(photo.id, e.target.value)}
                    placeholder="Escribe un pie de foto (opcional)"
                    maxLength={120}
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" onClick={() => onMove(photo.id, -1)} className={smallBtnClass} aria-label={`Mover foto ${index + 1} arriba`}>Subir</button>
                    <button type="button" onClick={() => onMove(photo.id, 1)} className={smallBtnClass} aria-label={`Mover foto ${index + 1} abajo`}>Bajar</button>
                    <button type="button" onClick={() => setCropPhotoId(photo.id)} className={smallBtnClass}>Recortar</button>
                    <button type="button" onClick={() => onRemove(photo.id)} className={`${smallBtnClass} border-[#F0C9D3] text-seal`}>Quitar</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {cropPhoto && (
        <CropModal
          photo={cropPhoto}
          onClose={() => setCropPhotoId(null)}
          onSave={(dataUrl, width, height) => {
            onCrop(cropPhoto.id, dataUrl, width, height);
            setCropPhotoId(null);
          }}
        />
      )}
    </div>
  );
}

function CropModal({
  photo,
  onClose,
  onSave,
}: {
  photo: PhotoItem;
  onClose: () => void;
  onSave: (dataUrl: string, width: number, height: number) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [offsetY, setOffsetY] = useState(50);
  const [offsetX, setOffsetX] = useState(50);

  function applyCrop() {
    const img = new Image();
    img.onload = () => {
      const size = Math.min(img.width, img.height) / zoom;
      const maxX = img.width - size;
      const maxY = img.height - size;
      const sx = (offsetX / 100) * maxX;
      const sy = (offsetY / 100) * maxY;
      const canvas = document.createElement("canvas");
      const out = Math.min(1200, Math.round(size));
      canvas.width = out;
      canvas.height = out;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, sx, sy, size, size, 0, 0, out, out);
      onSave(canvas.toDataURL("image/jpeg", 0.86), out, out);
    };
    img.src = photo.dataUrl;
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-[#2A1520]/45 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label="Recortar foto">
      <div className="w-full max-w-lg rounded-[1.75rem] bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-2xl text-wine">Recortar foto</h3>
          <button type="button" onClick={onClose} className="min-h-10 rounded-full px-3 text-sm font-semibold text-ink-muted hover:bg-rose-soft">Cerrar</button>
        </div>
        <p className="mt-2 text-sm text-ink-muted">Ajusta el encuadre. El recorte se guarda en formato cuadrado.</p>

        <div className="mt-4 overflow-hidden rounded-2xl bg-[#1f1418]">
          <div className="relative mx-auto aspect-square max-h-[50vh] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.dataUrl}
              alt="Vista previa de recorte"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ transform: `scale(${zoom})`, transformOrigin: `${offsetX}% ${offsetY}%` }}
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/30" />
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <Range label="Zoom" min={1} max={2.5} step={0.01} value={zoom} onChange={setZoom} />
          <Range label="Horizontal" min={0} max={100} step={1} value={offsetX} onChange={setOffsetX} />
          <Range label="Vertical" min={0} max={100} step={1} value={offsetY} onChange={setOffsetY} />
        </div>

        <div className="mt-6 flex gap-3">
          <button type="button" onClick={onClose} className="min-h-12 flex-1 rounded-full border border-[#D8B7C0] px-5 text-base font-bold text-wine">Cancelar</button>
          <button type="button" onClick={applyCrop} className="min-h-12 flex-1 rounded-full bg-seal px-5 text-base font-bold text-white hover:bg-seal-dark">Guardar recorte</button>
        </div>
      </div>
    </div>
  );
}

function Range({ label, min, max, step, value, onChange }: { label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-wine">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full accent-[#B3173A]" />
    </label>
  );
}

export function StepDetalles({
  draft,
  update,
  addReason,
  updateReason,
  removeReason,
  addTimeline,
  updateTimeline,
  removeTimeline,
}: {
  draft: LetterDraft;
  update: UpdateFn;
  addReason: () => void;
  updateReason: (index: number, value: string) => void;
  removeReason: (index: number) => void;
  addTimeline: () => void;
  updateTimeline: (id: string, patch: Partial<TimelineItem>) => void;
  removeTimeline: (id: string) => void;
}) {
  const spotifyOk = draft.music.embedUrl ? parseSpotifyEmbed(draft.music.embedUrl) : null;
  const youtubeOk = draft.music.embedUrl ? parseYouTubeEmbed(draft.music.embedUrl) : null;

  return (
    <div>
      <h2 className="font-display text-3xl tracking-[-0.02em] text-wine">Detalles que enamoran</h2>
      <p className="mt-2 text-base leading-7 text-ink-muted">Activa solo lo que quieras. Cada bloque es opcional.</p>

      <div className="mt-6 space-y-6">
        {/* Music */}
        <section className="rounded-[1.25rem] border border-[#ECDADF] bg-[#FFFCFC] p-5">
          <p className="font-display text-2xl text-wine">Música</p>
          <p className="mt-1 text-sm text-ink-muted">La música sonará cuando la persona abra la carta (nunca antes del toque).</p>

          <div className="mt-4 grid gap-2">
            {([
              ["none", "Sin música"],
              ["library", "Biblioteca libre de derechos"],
              ["spotify", "Enlace de Spotify"],
              ["youtube", "Enlace de YouTube"],
            ] as const).map(([value, label]) => (
              <label key={value} className="flex min-h-11 items-center gap-3 rounded-xl border border-[#ECDADF] bg-white px-4 py-2 text-sm font-medium text-ink">
                <input
                  type="radio"
                  name="music-mode"
                  className="accent-[#B3173A]"
                  checked={draft.music.mode === value}
                  onChange={() => update("music", { ...draft.music, mode: value })}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>

          {draft.music.mode === "library" && (
            <div className="mt-4 space-y-3">
              {MUSIC_LIBRARY.map((track) => (
                <label key={track.id} className="block rounded-xl border border-[#ECDADF] bg-white p-4">
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="music-track"
                      className="mt-1 accent-[#B3173A]"
                      checked={draft.music.trackId === track.id}
                      onChange={() => update("music", { ...draft.music, trackId: track.id })}
                    />
                    <div>
                      <p className="font-semibold text-wine">{track.name}</p>
                      <p className="text-sm text-ink-muted">{track.mood} · {track.source}</p>
                    </div>
                  </div>
                </label>
              ))}
              <p className="text-xs text-ink-muted">Puedes previsualizar la música en el panel de vista previa.</p>
            </div>
          )}

          {draft.music.mode === "spotify" && (
            <div className="mt-4">
              <label className="block text-sm font-semibold text-wine">Enlace de Spotify</label>
              <input
                className={`${inputClass} mt-2`}
                value={draft.music.embedUrl}
                onChange={(e) => update("music", { ...draft.music, embedUrl: e.target.value })}
                placeholder="https://open.spotify.com/track/..."
              />
              <p className={`mt-2 text-xs ${draft.music.embedUrl && !spotifyOk ? "text-seal" : "text-ink-muted"}`}>
                {draft.music.embedUrl && !spotifyOk ? "Pega un enlace válido de Spotify (canción, álbum o playlist)." : "Pega un enlace de Spotify para incrustarlo."}
              </p>
            </div>
          )}

          {draft.music.mode === "youtube" && (
            <div className="mt-4">
              <label className="block text-sm font-semibold text-wine">Enlace de YouTube</label>
              <input
                className={`${inputClass} mt-2`}
                value={draft.music.embedUrl}
                onChange={(e) => update("music", { ...draft.music, embedUrl: e.target.value })}
                placeholder="https://www.youtube.com/watch?v=..."
              />
              <p className={`mt-2 text-xs ${draft.music.embedUrl && !youtubeOk ? "text-seal" : "text-ink-muted"}`}>
                {draft.music.embedUrl && !youtubeOk ? "Pega un enlace válido de YouTube." : "Pega un enlace de YouTube para incrustarlo."}
              </p>
            </div>
          )}
        </section>

        {/* Reasons */}
        <section className="rounded-[1.25rem] border border-[#ECDADF] bg-[#FFFCFC] p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-2xl text-wine">Razones por las que te amo</p>
              <p className="mt-1 text-sm text-ink-muted">Una lista pequeña, pero poderosa.</p>
            </div>
            <Toggle checked={draft.reasonsEnabled} onChange={(v) => update("reasonsEnabled", v)} label="Mostrar razones" />
          </div>
          {draft.reasonsEnabled && (
            <div className="mt-4 space-y-3">
              {draft.reasons.map((reason, index) => (
                <div key={index} className="flex gap-2">
                  <input className={inputClass} value={reason} onChange={(e) => updateReason(index, e.target.value)} placeholder={`Razón ${index + 1}`} maxLength={120} />
                  <button type="button" onClick={() => removeReason(index)} className="min-h-12 shrink-0 rounded-xl border border-[#ECDADF] px-3 text-sm font-semibold text-ink-muted hover:text-seal" aria-label={`Quitar razón ${index + 1}`}>Quitar</button>
                </div>
              ))}
              <button type="button" onClick={addReason} className="min-h-10 rounded-full border border-[#D8B7C0] px-4 text-sm font-semibold text-wine hover:bg-rose-soft/50">+ Agregar razón</button>
            </div>
          )}
        </section>

        {/* Timeline */}
        <section className="rounded-[1.25rem] border border-[#ECDADF] bg-[#FFFCFC] p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-2xl text-wine">Línea de tiempo</p>
              <p className="mt-1 text-sm text-ink-muted">Momentos que cuentan su historia.</p>
            </div>
            <Toggle checked={draft.timelineEnabled} onChange={(v) => update("timelineEnabled", v)} label="Mostrar línea de tiempo" />
          </div>
          {draft.timelineEnabled && (
            <div className="mt-4 space-y-4">
              {draft.timeline.map((item, index) => (
                <div key={item.id} className="rounded-xl border border-[#ECDADF] bg-white p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-wine">Momento {index + 1}</p>
                    <button type="button" onClick={() => removeTimeline(item.id)} className="text-sm font-semibold text-ink-muted hover:text-seal">Quitar</button>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-[180px_1fr]">
                    <label className="block">
                      <span className="text-sm font-medium text-ink-muted">Fecha (opcional)</span>
                      <input type="date" className={`${inputClass} mt-1`} value={item.date} onChange={(e) => updateTimeline(item.id, { date: e.target.value })} />
                    </label>
                    <label className="block">
                      <span className="text-sm font-medium text-ink-muted">¿Qué pasó?</span>
                      <input className={`${inputClass} mt-1`} value={item.text} onChange={(e) => updateTimeline(item.id, { text: e.target.value })} placeholder="Ej. Nuestra primera salida" maxLength={120} />
                    </label>
                  </div>
                </div>
              ))}
              <button type="button" onClick={addTimeline} className="min-h-10 rounded-full border border-[#D8B7C0] px-4 text-sm font-semibold text-wine hover:bg-rose-soft/50">+ Agregar momento</button>
            </div>
          )}
        </section>

        {/* Secret */}
        <section className="rounded-[1.25rem] border border-[#ECDADF] bg-[#FFFCFC] p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-2xl text-wine">Mensaje final secreto</p>
              <p className="mt-1 text-sm text-ink-muted">Un mensajito extra que se descubre al final.</p>
            </div>
            <Toggle checked={draft.secretEnabled} onChange={(v) => update("secretEnabled", v)} label="Mostrar mensaje secreto" />
          </div>
          {draft.secretEnabled && (
            <div className="mt-4">
              <textarea
                className={`${inputClass} min-h-[110px] resize-y leading-7`}
                value={draft.secretMessage}
                onChange={(e) => update("secretMessage", e.target.value)}
                placeholder="Escribe un mensaje secreto..."
                maxLength={300}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export function StepEstilo({
  draft,
  update,
}: {
  draft: LetterDraft;
  update: UpdateFn;
}) {
  const experience = draft.experience ?? { particles: "hearts" as const, interactive: true };

  return (
    <div>
      <h2 className="font-display text-3xl tracking-[-0.02em] text-wine">Estilo y ambiente</h2>
      <p className="mt-2 text-base leading-7 text-ink-muted">
        Elige colores, tipografía y los detalles en movimiento que acompañan tu página.
      </p>

      <div className="mt-6">
        <p className="text-sm font-semibold text-wine">Frase de la portada</p>
        <p className="mt-1 text-sm text-ink-muted">Una línea corta que recibe a la persona antes de abrir.</p>
        <input
          className={`${inputClass} mt-2`}
          value={draft.heroLine ?? ""}
          onChange={(e) => update("heroLine", e.target.value)}
          placeholder="Una historia que sigo eligiendo, todos los días."
          maxLength={120}
        />
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-wine">Adornos en movimiento</p>
        <p className="mt-1 text-sm text-ink-muted">Flotan suavemente por la portada y el fondo.</p>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {PARTICLE_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => update("experience", { ...experience, particles: option.id })}
              className={[
                "flex flex-col items-center gap-1 rounded-xl border px-2 py-3 text-xs font-semibold transition-all",
                experience.particles === option.id
                  ? "border-seal bg-rose-soft/40 text-wine ring-2 ring-seal/15"
                  : "border-[#ECDADF] bg-white text-ink-muted hover:border-[#D8B7C0]",
              ].join(" ")}
            >
              <span className="text-xl" aria-hidden="true">{option.sample}</span>
              {option.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-start justify-between gap-4 rounded-2xl border border-[#ECDADF] bg-[#FFFCFC] p-5">
        <div>
          <p className="font-semibold text-wine">Momento interactivo</p>
          <p className="mt-1 text-sm leading-6 text-ink-muted">
            Un pequeño juego al final: corazones, velas, pregunta o abrazo según la temática.
          </p>
        </div>
        <Toggle
          checked={experience.interactive}
          onChange={(v) => update("experience", { ...experience, interactive: v })}
          label="Mostrar momento interactivo"
        />
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-wine">Color</p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {THEME_OPTIONS.map((theme) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => update("style", { ...draft.style, theme: theme.id })}
              className={[
                "rounded-2xl border p-3 text-left transition-all",
                draft.style.theme === theme.id ? "border-seal ring-2 ring-seal/20" : "border-[#ECDADF] hover:border-[#D8B7C0]",
              ].join(" ")}
            >
              <span className="block h-10 w-full rounded-xl" style={{ background: `linear-gradient(135deg, ${theme.soft}, ${theme.color})` }} />
              <span className="mt-2 block text-sm font-semibold text-wine">{theme.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-wine">Tipografía</p>
        <div className="mt-3 grid gap-3">
          {FONT_OPTIONS.map((font) => (
            <button
              key={font.id}
              type="button"
              onClick={() => update("style", { ...draft.style, font: font.id })}
              className={[
                "rounded-2xl border px-4 py-4 text-left transition-all",
                draft.style.font === font.id ? "border-seal ring-2 ring-seal/20 bg-rose-soft/20" : "border-[#ECDADF] hover:border-[#D8B7C0]",
              ].join(" ")}
            >
              <span className="block text-sm font-semibold text-wine">{font.name}</span>
              <span className={`mt-1 block text-2xl text-ink ${font.className}`}>{font.sample}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-rose-soft/40 p-5 ring-1 ring-rose/70">
        <p className="font-semibold text-wine">¿Todo listo?</p>
        <p className="mt-2 text-sm leading-6 text-ink-muted">
          Tu borrador se guarda automáticamente. Cuando estés conforme, toca “Compartir mi carta”: sellas el pago y obtienes el enlace de tu página para enviarla.
        </p>
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-wine">{label}</span>
      {hint && <span className="mt-1 block text-sm text-ink-muted">{hint}</span>}
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 text-sm font-medium text-ink-muted">
      <span className="sr-only">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={[
          "relative inline-flex h-7 w-12 items-center rounded-full transition-colors",
          checked ? "bg-seal" : "bg-[#DCC7CC]",
        ].join(" ")}
      >
        <span className={["inline-block h-5 w-5 transform rounded-full bg-white transition-transform", checked ? "translate-x-6" : "translate-x-1"].join(" ")} />
      </button>
      <span>{checked ? "Activo" : "Oculto"}</span>
    </label>
  );
}

const inputClass =
  "min-h-12 w-full rounded-xl border border-[#E2CBCD] bg-white px-4 py-3 text-base text-ink placeholder:text-[#A68A91] shadow-[inset_0_1px_2px_rgba(90,15,36,0.03)] focus:border-[#C98A98] focus:outline-none";

const smallBtnClass =
  "min-h-9 rounded-full border border-[#E2CBCD] bg-white px-3 text-sm font-semibold text-ink-muted hover:bg-rose-soft/40";
