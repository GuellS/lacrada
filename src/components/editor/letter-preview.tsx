"use client";

import type { Template } from "@/config/templates";
import type { LetterDraft } from "@/lib/letter/types";
import { LetterSite } from "@/components/letter/letter-site";

export function LetterPreview({
  draft,
  template,
}: {
  draft: LetterDraft;
  template: Template;
}) {
  const photos = draft.photos.map((photo, index) => ({
    id: photo.id,
    url: photo.dataUrl,
    caption: photo.caption,
    orden: index,
  }));

  return (
    <div className="overflow-hidden rounded-[2rem] border border-[#EAD7DC] bg-white shadow-[0_14px_36px_rgba(90,15,36,0.10)]">
      <div className="flex items-center justify-between gap-3 border-b border-[#F0DEE2] bg-[#FFFBFC] px-4 py-2.5">
        <span className="text-[0.66rem] font-bold tracking-[0.18em] text-[#B3173A] uppercase">
          Tu página en vivo
        </span>
        <span className="font-hand text-base text-[#8A5A67]">Así la verá</span>
      </div>
      <LetterSite draft={draft} templateId={template.id} photos={photos} mode="preview" />
    </div>
  );
}
