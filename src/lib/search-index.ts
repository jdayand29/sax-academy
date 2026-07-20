import { NOTES } from "@/content/notes-data";
import { SCALE_TYPES } from "@/content/scales-data";
import { CHORD_TYPES } from "@/content/chords-data";
import type { AppLocale } from "@/i18n/routing";

export interface SearchItem {
  title: string;
  subtitle: string;
  href: string;
  category: string;
  keywords: string;
}

interface SearchLabels {
  nota: string;
  escala: string;
  acorde: string;
  herramienta: string;
  pagina: string;
  afinador: string;
  afinadorSub: string;
  metronomo: string;
  metronomoSub: string;
  progreso: string;
  progresoSub: string;
  teoria: string;
  teoriaSub: string;
  escalasPage: string;
  escalasPageSub: string;
  notasPage: string;
  notasPageSub: string;
  acordesPage: string;
  acordesPageSub: string;
  aprender: string;
  aprenderSub: string;
  canciones: string;
  cancionesSub: string;
  explorar: string;
  explorarSub: string;
  herramientasPage: string;
  herramientasSub: string;
  perfil: string;
  perfilSub: string;
}

export function buildSearchIndex(locale: AppLocale, labels: SearchLabels) {
  const noteItems: SearchItem[] = NOTES.map((n) => ({
    title: `${n.sharpEs ?? n.nameEs} (${n.sharpEn ?? n.nameEn})`,
    subtitle: `${labels.nota} · ${n.frequency.toFixed(1)} Hz`,
    href: `/notas/${n.slug}`,
    category: labels.nota,
    keywords: `${n.nameEs} ${n.nameEn} ${n.sharpEs ?? ""} ${n.sharpEn ?? ""} ${n.flatEs ?? ""} ${n.flatEn ?? ""}`,
  }));

  const scaleItems: SearchItem[] = SCALE_TYPES.map((s) => ({
    title: s.name[locale] ?? s.name.es,
    subtitle: `${labels.escala} · ${s.nameEn}`,
    href: `/escalas/${s.slug}`,
    category: labels.escala,
    keywords: `${s.name.es} ${s.name.en} ${s.name.pt}`,
  }));

  const chordItems: SearchItem[] = CHORD_TYPES.map((c) => ({
    title: c.name[locale] ?? c.name.es,
    subtitle: `${labels.acorde} · ${c.symbol}`,
    href: "/acordes",
    category: labels.acorde,
    keywords: `${c.name.es} ${c.name.en} ${c.name.pt} ${c.symbol}`,
  }));

  const toolAndPageItems: SearchItem[] = [
    { title: labels.aprender, subtitle: labels.aprenderSub, href: "/aprender", category: labels.pagina, keywords: "aprender learn camino path unidades lecciones" },
    { title: labels.canciones, subtitle: labels.cancionesSub, href: "/canciones", category: labels.pagina, keywords: "canciones songs repertorio melodias" },
    { title: labels.explorar, subtitle: labels.explorarSub, href: "/explorar", category: labels.pagina, keywords: "explorar explore biblioteca referencia" },
    { title: labels.afinador, subtitle: labels.afinadorSub, href: "/afinador", category: labels.herramienta, keywords: "afinador tuner microfono cents" },
    { title: labels.metronomo, subtitle: labels.metronomoSub, href: "/metronomo", category: labels.herramienta, keywords: "metronomo metronome tempo bpm compas" },
    { title: labels.herramientasPage, subtitle: labels.herramientasSub, href: "/herramientas", category: labels.pagina, keywords: "herramientas tools afinador metronomo" },
    { title: labels.progreso, subtitle: labels.progresoSub, href: "/progreso", category: labels.pagina, keywords: "progreso progress nivel xp racha practica" },
    { title: labels.perfil, subtitle: labels.perfilSub, href: "/perfil", category: labels.pagina, keywords: "perfil profile cuenta meta diaria" },
    { title: labels.teoria, subtitle: labels.teoriaSub, href: "/teoria", category: labels.pagina, keywords: "teoria theory pentagrama clave silencios ligaduras alteraciones intervalos" },
    { title: labels.escalasPage, subtitle: labels.escalasPageSub, href: "/escalas", category: labels.pagina, keywords: "escalas scales equivalencia sostenidos bemoles" },
    { title: labels.notasPage, subtitle: labels.notasPageSub, href: "/notas", category: labels.pagina, keywords: "notas notes digitacion fingering" },
    { title: labels.acordesPage, subtitle: labels.acordesPageSub, href: "/acordes", category: labels.pagina, keywords: "acordes chords arpegios triadas septimas" },
  ];

  return {
    all: [...toolAndPageItems, ...noteItems, ...scaleItems, ...chordItems],
    toolAndPageItems,
  };
}

export function searchItems(
  query: string,
  index: { all: SearchItem[]; toolAndPageItems: SearchItem[] },
  limit = 8
): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return index.toolAndPageItems.slice(0, limit);

  return index.all
    .map((item) => {
      const haystack = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
      const idx = haystack.indexOf(q);
      return { item, idx };
    })
    .filter(({ idx }) => idx !== -1)
    .sort((a, b) => a.idx - b.idx)
    .slice(0, limit)
    .map(({ item }) => item);
}
