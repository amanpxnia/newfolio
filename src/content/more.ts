// The "More" pages: Music, Books, My gear. Add real items here; empty lists show an empty state.
// Keep notes to one line. Links are optional (Spotify, Apple Music, Goodreads, product pages).

export type MusicItem = { title: string; artist: string; note?: string; link?: string };
export type BookItem = { title: string; author: string; status: "reading" | "read" | "favourite"; note?: string; link?: string };
export type GearGroup = { group: string; items: { name: string; note?: string; link?: string }[] };

export const music: MusicItem[] = [
  // { title: "Track or album", artist: "Artist", note: "Why it's on repeat", link: "https://open.spotify.com/..." },
];

export const books: BookItem[] = [
  // { title: "Book title", author: "Author", status: "reading", note: "One-line takeaway" },
];

export const gear: GearGroup[] = [
  // { group: "Desk", items: [{ name: "Laptop", note: "Why I use it" }] },
  // { group: "Apps", items: [{ name: "App name" }] },
];
