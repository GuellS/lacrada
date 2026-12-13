"use client";

import type { LetterDraft } from "@/lib/letter/types";
import { LetterSite } from "@/components/letter/letter-site";

type PublicPhoto = { id: string; url: string | null; pie: string; orden: number };

export function PublicLetter({
  draft,
  templateId,
  photos,
}: {
  draft: LetterDraft;
  templateId: string;
  photos: PublicPhoto[];
}) {
  return <LetterSite draft={draft} templateId={templateId} photos={photos} mode="public" />;
}
