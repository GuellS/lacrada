export type MusicTrack = {
  id: string;
  name: string;
  mood: string;
  url: string;
  source: string;
};

export const MUSIC_LIBRARY: MusicTrack[] = [
  {
    id: "piano-suave-1",
    name: "Piano suave",
    mood: "Romántico y tranquilo",
    url: "https://cdn.pixabay.com/audio/2022/03/15/audio_8cb749d484.mp3",
    source: "Pixabay (libre de derechos)",
  },
  {
    id: "piano-suave-2",
    name: "Piano emotivo",
    mood: "Cálido y sentimental",
    url: "https://cdn.pixabay.com/audio/2023/07/30/audio_e0908e8569.mp3",
    source: "Pixabay (libre de derechos)",
  },
];

export function getTrackById(id: string | null | undefined) {
  return MUSIC_LIBRARY.find((t) => t.id === id) ?? null;
}

export function parseSpotifyEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    if (!u.hostname.includes("spotify.com")) return null;
    // Accept open.spotify.com/track/ID or /embed/track/ID
    const parts = u.pathname.split("/").filter(Boolean);
    const embedIndex = parts.indexOf("embed");
    const typeIndex = embedIndex >= 0 ? embedIndex + 1 : 0;
    const type = parts[typeIndex];
    const id = parts[typeIndex + 1];
    if (!type || !id) return null;
    if (!["track", "album", "playlist", "episode"].includes(type)) return null;
    return `https://open.spotify.com/embed/${type}/${id}?utm_source=lacrada`;
  } catch {
    return null;
  }
}

export function parseYouTubeEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    let id = "";
    if (u.hostname.includes("youtu.be")) {
      id = u.pathname.replace("/", "");
    } else if (u.hostname.includes("youtube.com")) {
      if (u.pathname.startsWith("/embed/")) id = u.pathname.split("/")[2] || "";
      else if (u.pathname.startsWith("/shorts/")) id = u.pathname.split("/")[2] || "";
      else id = u.searchParams.get("v") || "";
    }
    if (!id || !/^[a-zA-Z0-9_-]{6,20}$/.test(id)) return null;
    return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;
  } catch {
    return null;
  }
}
