"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Template } from "@/config/templates";
import { clearDraft, compressImageFile, loadDraft, saveDraft, uid } from "@/lib/letter/drafts";
import { createDraft, getTemplateContent } from "@/lib/letter/templates";
import { setServerIds, syncDraftToServer } from "@/lib/letter/server-sync";
import { ShareFunnel } from "@/components/editor/share-funnel";
import type { LetterDraft, PhotoItem, TimelineItem } from "@/lib/letter/types";
import { LetterPreview } from "@/components/editor/letter-preview";
import {
  StepPersonas,
  StepMensaje,
  StepFotos,
  StepDetalles,
  StepEstilo,
} from "@/components/editor/editor-steps";

type ServerIds = { cartaId: string; editToken: string; slug: string };

type Props = {
  template: Template;
  initialDraft?: LetterDraft;
  initialServerIds?: ServerIds;
};

const STEPS = [
  { id: "personas", label: "Para quién" },
  { id: "mensaje", label: "Tu carta" },
  { id: "fotos", label: "Fotos" },
  { id: "detalles", label: "Detalles" },
  { id: "estilo", label: "Estilo" },
] as const;

type StepId = (typeof STEPS)[number]["id"];



export function LetterEditor({ template, initialDraft, initialServerIds }: Props) {
  const templateContent = getTemplateContent(template.id);
  const [draft, setDraft] = useState<LetterDraft>(() => initialDraft ?? createDraft(template.id));
  const hydrated = useRef(false);
  const [step, setStep] = useState<StepId>("personas");
  const [showPreview, setShowPreview] = useState(false);
  const [savingState, setSavingState] = useState<"idle" | "saving" | "saved" | "local">(
    initialDraft ? "saved" : "idle"
  );
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [showShare, setShowShare] = useState(false);
  const saveTimer = useRef<number | null>(null);

  // Load draft on mount. Local draft is read after mount to avoid SSR/client mismatch.
  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;
    if (initialServerIds) {
      setServerIds(template.id, initialServerIds);
    }
    if (initialDraft) {
      saveDraft(initialDraft);
      return;
    }
    const loaded = loadDraft(template.id);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional one-time hydration from localStorage
    setDraft(loaded);
  }, [template.id, initialDraft, initialServerIds]);

  // Autosave (debounced). Local first, then sync to server when configured.
  useEffect(() => {
    if (!hydrated.current) return;
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(async () => {
      saveDraft(draft);
      const result = await syncDraftToServer(template.id, draft);
      setSavingState(result.ok ? "saved" : "local");
    }, 800);
    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, [draft, template.id]);

  function markSaving() {
    setSavingState("saving");
  }

  function update<K extends keyof LetterDraft>(key: K, value: LetterDraft[K]) {
    markSaving();
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function applySuggestion(index: number) {
    const s = templateContent.suggestions[index];
    if (!s) return;
    setDraft((prev) => ({ ...prev, title: s.title, message: s.message }));
  }

  async function handlePhotos(files: FileList | null) {
    if (!files || files.length === 0) return;
    setPhotoError(null);
    const maxPhotos = 15; // editor allows up to 15 (Especial plan); plan enforced at payment
    const remaining = maxPhotos - draft.photos.length;
    const slice = Array.from(files).slice(0, Math.max(0, remaining));
    if (slice.length < files.length) {
      setPhotoError(`Puedes subir hasta ${maxPhotos} fotos en esta carta.`);
    }
    const items: PhotoItem[] = [];
    for (const file of slice) {
      if (!file.type.startsWith("image/")) continue;
      try {
        const compressed = await compressImageFile(file, { maxSize: 1600, quality: 0.82 });
        items.push({
          id: uid("photo"),
          dataUrl: compressed.dataUrl,
          caption: "",
          width: compressed.width,
          height: compressed.height,
        });
      } catch {
        setPhotoError("No pudimos procesar una de las fotos. Intenta con otra imagen.");
      }
    }
    if (items.length > 0) {
      markSaving();
      setDraft((prev) => ({ ...prev, photos: [...prev.photos, ...items] }));
    }
  }

  function movePhoto(id: string, dir: -1 | 1) {
    markSaving();
    setDraft((prev) => {
      const arr = [...prev.photos];
      const idx = arr.findIndex((p) => p.id === id);
      const next = idx + dir;
      if (idx < 0 || next < 0 || next >= arr.length) return prev;
      const [item] = arr.splice(idx, 1);
      arr.splice(next, 0, item);
      return { ...prev, photos: arr };
    });
  }

  function removePhoto(id: string) {
    markSaving();
    setDraft((prev) => ({ ...prev, photos: prev.photos.filter((p) => p.id !== id) }));
  }

  function updatePhotoCaption(id: string, caption: string) {
    markSaving();
    setDraft((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === id ? { ...p, caption } : p)),
    }));
  }

  function addReason() {
    update("reasons", [...draft.reasons, ""]);
  }
  function updateReason(index: number, value: string) {
    const next = [...draft.reasons];
    next[index] = value;
    update("reasons", next);
  }
  function removeReason(index: number) {
    update("reasons", draft.reasons.filter((_, i) => i !== index));
  }

  function addTimeline() {
    const item: TimelineItem = { id: uid("t"), date: "", text: "" };
    update("timeline", [...draft.timeline, item]);
  }
  function updateTimeline(id: string, patch: Partial<TimelineItem>) {
    update("timeline", draft.timeline.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }
  function removeTimeline(id: string) {
    update("timeline", draft.timeline.filter((t) => t.id !== id));
  }

  function resetDraft() {
    const fresh = createDraft(template.id);
    clearDraft(template.id);
    markSaving();
    setDraft(fresh);
  }

  const stepIndex = STEPS.findIndex((s) => s.id === step);
  const progress = ((stepIndex + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-full bg-[#FFF9FA]">
      <div className="border-b border-rose/70 bg-paper/90">
        <div className="section-shell py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Link href="/plantillas" className="text-sm font-semibold text-seal underline decoration-rose underline-offset-4">
                ← Volver a plantillas
              </Link>
              <p className="mt-2 text-sm text-ink-muted">
                Plantilla: <span className="font-semibold text-wine">{template.name}</span>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-ink-muted" aria-live="polite">
                {savingState === "saving"
                  ? "Guardando borrador..."
                  : savingState === "saved"
                    ? "Borrador guardado"
                    : savingState === "local"
                      ? "Guardado en este dispositivo"
                      : ""}
              </span>
              <button
                type="button"
                onClick={resetDraft}
                className="min-h-10 rounded-full border border-[#E8D3D8] px-4 text-sm font-semibold text-ink-muted hover:bg-white"
              >
                Limpiar
              </button>
              <button
                type="button"
                onClick={() => setShowShare(true)}
                className="min-h-10 rounded-full bg-seal px-4 text-sm font-bold text-white hover:bg-seal-dark"
              >
                Compartir
              </button>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between gap-3 text-sm text-ink-muted">
              <span>Paso {stepIndex + 1} de {STEPS.length}: <span className="font-semibold text-wine">{STEPS[stepIndex].label}</span></span>
              <button
                type="button"
                className="inline-flex min-h-10 items-center rounded-full border border-[#D8B7C0] bg-white px-4 text-sm font-bold text-wine lg:hidden"
                onClick={() => setShowPreview((v) => !v)}
              >
                {showPreview ? "Ver editor" : "Ver vista previa"}
              </button>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-rose/70" aria-hidden="true">
              <div className="h-full rounded-full bg-seal transition-all" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {STEPS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id)}
                  className={[
                    "min-h-10 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors",
                    s.id === step
                      ? "bg-seal text-white"
                      : i < stepIndex
                        ? "bg-rose-soft text-wine"
                        : "bg-white text-ink-muted ring-1 ring-rose/70",
                  ].join(" ")}
                >
                  {i + 1}. {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="section-shell grid gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:py-8">
        <div className={[showPreview ? "hidden lg:block" : "block", "min-w-0"].join(" ")}>
          <div className="rounded-[1.75rem] border border-[#ECDADF] bg-white/85 p-5 shadow-[0_6px_20px_rgba(90,15,36,0.05)] sm:p-7">
            {step === "personas" && (
              <StepPersonas draft={draft} onChange={update} />
            )}
            {step === "mensaje" && (
              <StepMensaje
                draft={draft}
                onChange={update}
                suggestions={templateContent.suggestions}
                onApplySuggestion={applySuggestion}
              />
            )}
            {step === "fotos" && (
              <StepFotos
                draft={draft}
                onPick={handlePhotos}
                onMove={movePhoto}
                onRemove={removePhoto}
                onCaption={updatePhotoCaption}
                onCrop={(id, dataUrl, width, height) => {
                  markSaving();
                  setDraft((prev) => ({
                    ...prev,
                    photos: prev.photos.map((p) =>
                      p.id === id ? { ...p, dataUrl, width, height } : p
                    ),
                  }));
                }}
                error={photoError}
              />
            )}
            {step === "detalles" && (
              <StepDetalles
                draft={draft}
                update={update}
                addReason={addReason}
                updateReason={updateReason}
                removeReason={removeReason}
                addTimeline={addTimeline}
                updateTimeline={updateTimeline}
                removeTimeline={removeTimeline}
              />
            )}
            {step === "estilo" && (
              <StepEstilo draft={draft} update={update} />
            )}

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-rose/60 pt-5">
              <button
                type="button"
                onClick={() => setStep(STEPS[Math.max(0, stepIndex - 1)].id)}
                disabled={stepIndex === 0}
                className="min-h-12 rounded-full border border-[#D8B7C0] px-5 text-base font-bold text-wine disabled:opacity-40"
              >
                Atrás
              </button>
              {stepIndex < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(STEPS[stepIndex + 1].id)}
                  className="min-h-12 rounded-full bg-seal px-6 text-base font-bold text-white hover:bg-seal-dark"
                >
                  Siguiente
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowShare(true)}
                  className="min-h-12 rounded-full bg-seal px-6 text-base font-bold text-white shadow-[0_10px_24px_rgba(179,23,58,0.20)] hover:bg-seal-dark"
                >
                  Compartir mi carta
                </button>
              )}
            </div>
          </div>
        </div>

        <div className={[showPreview ? "block" : "hidden lg:block", "min-w-0 lg:sticky lg:top-24"].join(" ")}>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-bold tracking-[0.08em] text-wine uppercase">Vista previa en vivo</p>
            <span className="font-hand text-lg text-wine/60">Así se va sintiendo</span>
          </div>
          <LetterPreview draft={draft} template={template} />
        </div>
      </div>

      {showShare && (
        <ShareFunnel draft={draft} template={template} onClose={() => setShowShare(false)} />
      )}
    </div>
  );
}


