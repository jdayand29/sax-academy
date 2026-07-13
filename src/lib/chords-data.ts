import { NOTES, type NoteData } from "./notes-data";

export interface ChordType {
  slug: string;
  nameEs: string;
  nameEn: string;
  symbol: string; // ej. "C", "Cm", "Cmaj7"
  intervals: number[]; // semitonos desde la fundamental (Do4), sin octava final
  degreeLabels: string[]; // ej. ["Fundamental", "3ª mayor", "5ª justa"]
  category: "Tríada" | "Séptima";
  description: string;
}

export const CHORD_TYPES: ChordType[] = [
  {
    slug: "mayor",
    nameEs: "Tríada Mayor",
    nameEn: "Major Triad",
    symbol: "C",
    intervals: [0, 4, 7],
    degreeLabels: ["Fundamental", "3ª mayor", "5ª justa"],
    category: "Tríada",
    description:
      "La base de la armonía: fundamental, tercera mayor y quinta justa. Suena estable y resuelta.",
  },
  {
    slug: "menor",
    nameEs: "Tríada Menor",
    nameEn: "Minor Triad",
    symbol: "Cm",
    intervals: [0, 3, 7],
    degreeLabels: ["Fundamental", "3ª menor", "5ª justa"],
    category: "Tríada",
    description:
      "Igual que la mayor pero con la tercera bajada medio tono. Color más oscuro y melancólico.",
  },
  {
    slug: "aumentado",
    nameEs: "Tríada Aumentada",
    nameEn: "Augmented Triad",
    symbol: "C+",
    intervals: [0, 4, 8],
    degreeLabels: ["Fundamental", "3ª mayor", "5ª aumentada"],
    category: "Tríada",
    description:
      "Tercera mayor y quinta subida medio tono. Suena tensa e inestable — muy usada como acorde de paso.",
  },
  {
    slug: "disminuido",
    nameEs: "Tríada Disminuida",
    nameEn: "Diminished Triad",
    symbol: "C°",
    intervals: [0, 3, 6],
    degreeLabels: ["Fundamental", "3ª menor", "5ª disminuida"],
    category: "Tríada",
    description:
      "Tercera y quinta bajadas medio tono cada una. Sonido tenso, típicamente resuelve hacia otro acorde.",
  },
  {
    slug: "septima-mayor",
    nameEs: "Séptima Mayor",
    nameEn: "Major 7th",
    symbol: "Cmaj7",
    intervals: [0, 4, 7, 11],
    degreeLabels: ["Fundamental", "3ª mayor", "5ª justa", "7ª mayor"],
    category: "Séptima",
    description:
      "Tríada mayor con séptima mayor añadida. Sonido suave y 'jazzero', muy común en baladas.",
  },
  {
    slug: "septima-menor",
    nameEs: "Séptima Menor",
    nameEn: "Minor 7th",
    symbol: "Cm7",
    intervals: [0, 3, 7, 10],
    degreeLabels: ["Fundamental", "3ª menor", "5ª justa", "7ª menor"],
    category: "Séptima",
    description:
      "Tríada menor con séptima menor. El acorde más común en el jazz para funciones de subdominante (ii).",
  },
  {
    slug: "septima-dominante",
    nameEs: "Séptima de Dominante",
    nameEn: "Dominant 7th",
    symbol: "C7",
    intervals: [0, 4, 7, 10],
    degreeLabels: ["Fundamental", "3ª mayor", "5ª justa", "7ª menor"],
    category: "Séptima",
    description:
      "Tríada mayor con séptima menor. Genera tensión que pide resolver a la tónica — el motor del blues y el jazz.",
  },
  {
    slug: "semidisminuido",
    nameEs: "Semidisminuido",
    nameEn: "Half-Diminished 7th",
    symbol: "Cm7♭5",
    intervals: [0, 3, 6, 10],
    degreeLabels: ["Fundamental", "3ª menor", "5ª disminuida", "7ª menor"],
    category: "Séptima",
    description:
      "Tríada disminuida con séptima menor. Es el acorde 'ii' típico en progresiones ii-V-i menores del jazz.",
  },
  {
    slug: "septima-disminuida",
    nameEs: "Séptima Disminuida",
    nameEn: "Diminished 7th",
    symbol: "C°7",
    intervals: [0, 3, 6, 9],
    degreeLabels: ["Fundamental", "3ª menor", "5ª disminuida", "7ª disminuida"],
    category: "Séptima",
    description:
      "Tríada disminuida con séptima disminuida (equivalente a una 6ª mayor). Simétrico: cada nota puede actuar como fundamental.",
  },
];

export function getChordNotes(chord: ChordType): NoteData[] {
  return chord.intervals.map((i) => NOTES[i]);
}
