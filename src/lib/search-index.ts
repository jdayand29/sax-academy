import { NOTES } from "./notes-data";
import { SCALE_TYPES } from "./scales-data";
import { CHORD_TYPES } from "./chords-data";

export interface SearchItem {
  title: string;
  subtitle: string;
  href: string;
  category: "Nota" | "Escala" | "Acorde" | "Herramienta" | "Página";
  keywords: string;
}

const NOTE_ITEMS: SearchItem[] = NOTES.map((n) => ({
  title: `${n.sharpEs ?? n.nameEs} (${n.sharpEn ?? n.nameEn})`,
  subtitle: `Nota · ${n.frequency.toFixed(1)} Hz`,
  href: `/notas/${n.slug}`,
  category: "Nota",
  keywords: `${n.nameEs} ${n.nameEn} ${n.sharpEs ?? ""} ${n.sharpEn ?? ""} ${n.flatEs ?? ""} ${n.flatEn ?? ""}`,
}));

const SCALE_ITEMS: SearchItem[] = SCALE_TYPES.map((s) => ({
  title: s.nameEs,
  subtitle: `Escala · ${s.nameEn}`,
  href: `/escalas/${s.slug}`,
  category: "Escala",
  keywords: `${s.nameEs} ${s.nameEn}`,
}));

const CHORD_ITEMS: SearchItem[] = CHORD_TYPES.map((c) => ({
  title: c.nameEs,
  subtitle: `Acorde · ${c.symbol}`,
  href: "/acordes",
  category: "Acorde",
  keywords: `${c.nameEs} ${c.nameEn} ${c.symbol} acorde`,
}));

const TOOL_AND_PAGE_ITEMS: SearchItem[] = [
  { title: "Afinador", subtitle: "Herramienta en tiempo real", href: "/afinador", category: "Herramienta", keywords: "afinador tuner microfono cents" },
  { title: "Metrónomo", subtitle: "Herramienta de tempo", href: "/metronomo", category: "Herramienta", keywords: "metronomo tempo bpm compas" },
  { title: "Mi progreso", subtitle: "Nivel, XP y racha", href: "/progreso", category: "Página", keywords: "progreso nivel xp racha practica" },
  { title: "Lectura musical", subtitle: "Teoría: pentagrama, compases, silencios", href: "/teoria", category: "Página", keywords: "teoria pentagrama clave silencios ligaduras alteraciones intervalos" },
  { title: "Escalas", subtitle: "Equivalencia de notas y tipos de escala", href: "/escalas", category: "Página", keywords: "escalas equivalencia sostenidos bemoles" },
  { title: "Notas", subtitle: "Todas las notas del saxofón", href: "/notas", category: "Página", keywords: "notas digitacion" },
  { title: "Acordes", subtitle: "Teoría de acordes y arpegios", href: "/acordes", category: "Página", keywords: "acordes arpegios triadas septimas" },
];

export const SEARCH_INDEX: SearchItem[] = [
  ...TOOL_AND_PAGE_ITEMS,
  ...NOTE_ITEMS,
  ...SCALE_ITEMS,
  ...CHORD_ITEMS,
];

export function searchItems(query: string, limit = 8): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return TOOL_AND_PAGE_ITEMS.slice(0, limit);

  return SEARCH_INDEX.map((item) => {
    const haystack = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
    const idx = haystack.indexOf(q);
    return { item, idx };
  })
    .filter(({ idx }) => idx !== -1)
    .sort((a, b) => a.idx - b.idx)
    .slice(0, limit)
    .map(({ item }) => item);
}
