import type { LetterDraft } from "./types";

type ServerIds = { cartaId: string; editToken: string; slug: string };

const key = (templateId: string) => `lacrada:server:${templateId}`;

export function getServerIds(templateId: string): ServerIds | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key(templateId));
    return raw ? (JSON.parse(raw) as ServerIds) : null;
  } catch {
    return null;
  }
}

export function setServerIds(templateId: string, ids: ServerIds) {
  window.localStorage.setItem(key(templateId), JSON.stringify(ids));
}

type CreateResponse = {
  carta?: { id: string; slug: string };
  editToken?: string;
  error?: string;
};

type PatchResponse = { error?: string };

export async function syncDraftToServer(
  templateId: string,
  draft: LetterDraft
): Promise<{ ok: boolean; ids?: ServerIds; error?: string }> {
  try {
    const existing = getServerIds(templateId);
    if (!existing) {
      const res = await fetch("/api/letters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plantilla: templateId, contenido: draft, plan: "esencial" }),
      });
      const data = (await res.json()) as CreateResponse;
      if (!res.ok || !data.carta?.id || !data.carta?.slug || !data.editToken) {
        return { ok: false, error: data?.error || "No se pudo crear la carta." };
      }
      const ids: ServerIds = {
        cartaId: data.carta.id,
        editToken: data.editToken,
        slug: data.carta.slug,
      };
      setServerIds(templateId, ids);
      return { ok: true, ids };
    }

    const res = await fetch(`/api/letters/${existing.cartaId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${existing.editToken}`,
      },
      body: JSON.stringify({ contenido: draft }),
    });
    const data = (await res.json()) as PatchResponse;
    if (!res.ok) return { ok: false, error: data?.error || "No se pudo guardar." };
    return { ok: true, ids: existing };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Error de red." };
  }
}
