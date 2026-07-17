import type { LocalizedText, Difficulty } from "./notes-data";

export type LeccionTipo = "nota" | "escala" | "cancion";

/**
 * Envoltorio pedagógico: no es un tipo de contenido propio, referencia una
 * Nota, Escala o Canción ya existente por slug (ADR-007). El objetivo/nivel/
 * minutos son del contexto de la lección, no del contenido en sí (la misma
 * nota puede aparecer en Explorar sin este envoltorio).
 */
export interface Leccion {
  slug: string;
  tipo: LeccionTipo;
  contenidoSlug: string;
  objetivo: LocalizedText;
  minutos: number;
  nivel: Difficulty;
}

export interface Unidad {
  slug: string;
  nombre: LocalizedText;
  lecciones: Leccion[];
}
