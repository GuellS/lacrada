import type { TemplateId } from "@/config/templates";
import type { LetterDraft } from "./types";
import { createDraft } from "./templates";

const KEY_PREFIX = "lacrada:draft:";

function keyFor(templateId: TemplateId) {
  return `${KEY_PREFIX}${templateId}`;
}

export function loadDraft(templateId: TemplateId): LetterDraft {
  if (typeof window === "undefined") return createDraft(templateId);
  try {
    const raw = window.localStorage.getItem(keyFor(templateId));
    if (!raw) return createDraft(templateId);
    const parsed = JSON.parse(raw) as Partial<LetterDraft>;
    // Merge with defaults so new fields don't break old drafts.
    const defaults = createDraft(templateId);
    return {
      ...defaults,
      ...parsed,
      templateId,
      version: 1,
      experience: { ...defaults.experience, ...(parsed.experience ?? {}) },
    };
  } catch {
    return createDraft(templateId);
  }
}

export function saveDraft(draft: LetterDraft) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    keyFor(draft.templateId),
    JSON.stringify({ ...draft, updatedAt: new Date().toISOString() })
  );
}

export function clearDraft(templateId: TemplateId) {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(keyFor(templateId));
}

export function uid(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

export async function compressImageFile(
  file: File,
  opts: { maxSize?: number; quality?: number } = {}
): Promise<{ dataUrl: string; width: number; height: number }> {
  const maxSize = opts.maxSize ?? 1600;
  const quality = opts.quality ?? 0.82;

  const bitmap = await createImageBitmap(file);
  const { width, height } = bitmap;
  const scale = Math.min(1, maxSize / Math.max(width, height));
  const targetW = Math.max(1, Math.round(width * scale));
  const targetH = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("No se pudo procesar la imagen.");
  }
  ctx.drawImage(bitmap, 0, 0, targetW, targetH);
  bitmap.close();

  // Prefer jpeg for photos; use png if original was png with transparency? Keep simple: jpeg.
  const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
  const dataUrl = canvas.toDataURL(mime, mime === "image/jpeg" ? quality : undefined);
  return { dataUrl, width: targetW, height: targetH };
}
