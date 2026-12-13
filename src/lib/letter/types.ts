import type { TemplateId } from "@/config/templates";

export type PhotoItem = {
  id: string;
  dataUrl: string;
  caption: string;
  width: number;
  height: number;
};

export type TimelineItem = {
  id: string;
  date: string;
  text: string;
};

export type MusicMode = "none" | "library" | "spotify" | "youtube";

export type MusicSettings = {
  mode: MusicMode;
  trackId: string | null;
  embedUrl: string;
};

export type StyleSettings = {
  theme: "vino" | "rosa" | "noche" | "crema";
  font: "clasica" | "moderna" | "manuscrita";
};

export type ParticleStyle = "hearts" | "petals" | "sparkles" | "confetti" | "stars" | "none";

export type ExperienceSettings = {
  particles: ParticleStyle;
  interactive: boolean;
};

export type LetterDraft = {
  version: 1;
  templateId: TemplateId;
  senderName: string;
  recipientName: string;
  nickname: string;
  startDate: string;
  title: string;
  message: string;
  heroLine: string;
  photos: PhotoItem[];
  music: MusicSettings;
  reasonsEnabled: boolean;
  reasons: string[];
  timelineEnabled: boolean;
  timeline: TimelineItem[];
  secretEnabled: boolean;
  secretMessage: string;
  style: StyleSettings;
  experience: ExperienceSettings;
  updatedAt: string;
};

export const THEME_OPTIONS: { id: StyleSettings["theme"]; name: string; color: string; bg: string; soft: string }[] = [
  { id: "vino", name: "Vino", color: "#5A0F24", bg: "#FFF7F8", soft: "#F7DCE2" },
  { id: "rosa", name: "Rosa", color: "#B85C72", bg: "#FFF8FA", soft: "#FBE4EA" },
  { id: "noche", name: "Noche", color: "#3A2430", bg: "#FBF7F8", soft: "#EFE6E8" },
  { id: "crema", name: "Crema", color: "#7A4A3A", bg: "#FFFAF5", soft: "#F7EDE4" },
];

export const FONT_OPTIONS: { id: StyleSettings["font"]; name: string; className: string; sample: string }[] = [
  { id: "clasica", name: "Clásica", className: "font-display", sample: "Una carta con calma" },
  { id: "moderna", name: "Moderna", className: "font-body", sample: "Una carta con calma" },
  { id: "manuscrita", name: "Manuscrita", className: "font-hand", sample: "Una carta con calma" },
];
