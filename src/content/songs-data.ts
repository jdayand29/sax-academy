import { NOTES, getNoteBySlug, type Difficulty, type LocalizedText } from "./notes-data";

export interface CancionNota {
  /** slug de la nota en notes-data.ts */
  notaSlug: string;
  /** duración en segundos */
  duracion: number;
}

export interface Cancion {
  slug: string;
  titulo: LocalizedText;
  dificultad: Difficulty;
  /** slugs de notas que hace falta conocer antes de intentarla */
  notasRequisito: string[];
  secuencia: CancionNota[];
  duracionEstimadaMinutos: number;
}

/**
 * Contenido real (no simulado): la app reproduce esta secuencia usando el
 * mismo motor de audio de las escalas (lib/scale-audio.ts), con las
 * grabaciones reales de cada nota ya existentes en public/audio/notes/.
 * Todavía no hay una pista de acompañamiento producida aparte — es una
 * implementación deliberadamente simple mientras esa etapa de contenido no
 * llega, no una simulación falsa: el audio que suena es el real.
 */
export const SONGS: Cancion[] = [
  {
    slug: "vuela-alto",
    titulo: { es: "Vuela Alto", en: "Fly High", pt: "Voe Alto" },
    dificultad: "principiante",
    notasRequisito: ["sol", "la", "si"],
    duracionEstimadaMinutos: 8,
    secuencia: [
      { notaSlug: "sol", duracion: 0.5 },
      { notaSlug: "la", duracion: 0.5 },
      { notaSlug: "si", duracion: 0.5 },
      { notaSlug: "la", duracion: 0.5 },
      { notaSlug: "sol", duracion: 1 },
      { notaSlug: "sol", duracion: 0.5 },
      { notaSlug: "la", duracion: 0.5 },
      { notaSlug: "si", duracion: 0.5 },
      { notaSlug: "la", duracion: 0.5 },
      { notaSlug: "sol", duracion: 1 },
      { notaSlug: "si", duracion: 0.5 },
      { notaSlug: "si", duracion: 0.5 },
      { notaSlug: "la", duracion: 0.5 },
      { notaSlug: "sol", duracion: 1.5 },
    ],
  },
  {
    slug: "escalera-de-do",
    titulo: { es: "Escalera de Do", en: "Do's Ladder", pt: "Escada de Dó" },
    dificultad: "principiante",
    notasRequisito: ["do", "re", "mi", "fa", "sol"],
    duracionEstimadaMinutos: 8,
    secuencia: [
      { notaSlug: "do", duracion: 0.5 },
      { notaSlug: "re", duracion: 0.5 },
      { notaSlug: "mi", duracion: 0.5 },
      { notaSlug: "fa", duracion: 0.5 },
      { notaSlug: "sol", duracion: 1 },
      { notaSlug: "sol", duracion: 0.5 },
      { notaSlug: "fa", duracion: 0.5 },
      { notaSlug: "mi", duracion: 0.5 },
      { notaSlug: "re", duracion: 0.5 },
      { notaSlug: "do", duracion: 1.5 },
    ],
  },
];

export function getCancionBySlug(slug: string) {
  return SONGS.find((c) => c.slug === slug);
}

export function getCancionNotas(cancion: Cancion) {
  return cancion.secuencia.map((paso) => ({
    ...paso,
    nota: getNoteBySlug(paso.notaSlug)!,
  }));
}

/** Placeholder de seguridad en tiempo de desarrollo: falla rápido si un slug
 * de nota referenciado en una canción no existe (protege contra un typo). */
if (process.env.NODE_ENV !== "production") {
  for (const cancion of SONGS) {
    for (const paso of cancion.secuencia) {
      if (!NOTES.some((n) => n.slug === paso.notaSlug)) {
        throw new Error(`Canción "${cancion.slug}": nota inexistente "${paso.notaSlug}"`);
      }
    }
  }
}
