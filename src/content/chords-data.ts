import { NOTES, type NoteData, type LocalizedText, type LocalizedList } from "./notes-data";

export interface ChordType {
  slug: string;
  name: LocalizedText;
  symbol: string; // ej. "C", "Cm", "Cmaj7"
  intervals: number[]; // semitonos desde la fundamental (Do4), sin octava final
  degreeLabels: LocalizedList; // ej. ["Fundamental", "3ª mayor", "5ª justa"]
  category: LocalizedText;
  description: LocalizedText;
}

const TRIADA: LocalizedText = { es: "Tríada", en: "Triad", pt: "Tríade" };
const SEPTIMA: LocalizedText = { es: "Séptima", en: "7th Chord", pt: "Sétima" };

export const CHORD_TYPES: ChordType[] = [
  {
    slug: "mayor",
    name: { es: "Tríada Mayor", en: "Major Triad", pt: "Tríade Maior" },
    symbol: "C",
    intervals: [0, 4, 7],
    degreeLabels: {
      es: ["Fundamental", "3ª mayor", "5ª justa"],
      en: ["Root", "Major 3rd", "Perfect 5th"],
      pt: ["Fundamental", "3ª maior", "5ª justa"],
    },
    category: TRIADA,
    description: {
      es: "La base de la armonía: fundamental, tercera mayor y quinta justa. Suena estable y resuelta.",
      en: "The foundation of harmony: root, major third and perfect fifth. It sounds stable and resolved.",
      pt: "A base da harmonia: fundamental, terça maior e quinta justa. Soa estável e resolvido.",
    },
  },
  {
    slug: "menor",
    name: { es: "Tríada Menor", en: "Minor Triad", pt: "Tríade Menor" },
    symbol: "Cm",
    intervals: [0, 3, 7],
    degreeLabels: {
      es: ["Fundamental", "3ª menor", "5ª justa"],
      en: ["Root", "Minor 3rd", "Perfect 5th"],
      pt: ["Fundamental", "3ª menor", "5ª justa"],
    },
    category: TRIADA,
    description: {
      es: "Igual que la mayor pero con la tercera bajada medio tono. Color más oscuro y melancólico.",
      en: "Same as the major triad but with the third lowered a semitone. A darker, more melancholic color.",
      pt: "Igual à maior, mas com a terça baixada meio tom. Cor mais escura e melancólica.",
    },
  },
  {
    slug: "aumentado",
    name: { es: "Tríada Aumentada", en: "Augmented Triad", pt: "Tríade Aumentada" },
    symbol: "C+",
    intervals: [0, 4, 8],
    degreeLabels: {
      es: ["Fundamental", "3ª mayor", "5ª aumentada"],
      en: ["Root", "Major 3rd", "Augmented 5th"],
      pt: ["Fundamental", "3ª maior", "5ª aumentada"],
    },
    category: TRIADA,
    description: {
      es: "Tercera mayor y quinta subida medio tono. Suena tensa e inestable — muy usada como acorde de paso.",
      en: "Major third and fifth raised a semitone. Sounds tense and unstable — widely used as a passing chord.",
      pt: "Terça maior e quinta subida meio tom. Soa tensa e instável — muito usada como acorde de passagem.",
    },
  },
  {
    slug: "disminuido",
    name: { es: "Tríada Disminuida", en: "Diminished Triad", pt: "Tríade Diminuta" },
    symbol: "C°",
    intervals: [0, 3, 6],
    degreeLabels: {
      es: ["Fundamental", "3ª menor", "5ª disminuida"],
      en: ["Root", "Minor 3rd", "Diminished 5th"],
      pt: ["Fundamental", "3ª menor", "5ª diminuta"],
    },
    category: TRIADA,
    description: {
      es: "Tercera y quinta bajadas medio tono cada una. Sonido tenso, típicamente resuelve hacia otro acorde.",
      en: "Third and fifth each lowered a semitone. A tense sound that typically resolves toward another chord.",
      pt: "Terça e quinta baixadas meio tom cada uma. Som tenso, tipicamente resolve para outro acorde.",
    },
  },
  {
    slug: "septima-mayor",
    name: { es: "Séptima Mayor", en: "Major 7th", pt: "Sétima Maior" },
    symbol: "Cmaj7",
    intervals: [0, 4, 7, 11],
    degreeLabels: {
      es: ["Fundamental", "3ª mayor", "5ª justa", "7ª mayor"],
      en: ["Root", "Major 3rd", "Perfect 5th", "Major 7th"],
      pt: ["Fundamental", "3ª maior", "5ª justa", "7ª maior"],
    },
    category: SEPTIMA,
    description: {
      es: "Tríada mayor con séptima mayor añadida. Sonido suave y 'jazzero', muy común en baladas.",
      en: "Major triad with an added major seventh. A smooth, 'jazzy' sound, very common in ballads.",
      pt: "Tríade maior com sétima maior adicionada. Som suave e 'jazzístico', muito comum em baladas.",
    },
  },
  {
    slug: "septima-menor",
    name: { es: "Séptima Menor", en: "Minor 7th", pt: "Sétima Menor" },
    symbol: "Cm7",
    intervals: [0, 3, 7, 10],
    degreeLabels: {
      es: ["Fundamental", "3ª menor", "5ª justa", "7ª menor"],
      en: ["Root", "Minor 3rd", "Perfect 5th", "Minor 7th"],
      pt: ["Fundamental", "3ª menor", "5ª justa", "7ª menor"],
    },
    category: SEPTIMA,
    description: {
      es: "Tríada menor con séptima menor. El acorde más común en el jazz para funciones de subdominante (ii).",
      en: "Minor triad with a minor seventh. The most common chord in jazz for subdominant (ii) functions.",
      pt: "Tríade menor com sétima menor. O acorde mais comum no jazz para funções de subdominante (ii).",
    },
  },
  {
    slug: "septima-dominante",
    name: { es: "Séptima de Dominante", en: "Dominant 7th", pt: "Sétima de Dominante" },
    symbol: "C7",
    intervals: [0, 4, 7, 10],
    degreeLabels: {
      es: ["Fundamental", "3ª mayor", "5ª justa", "7ª menor"],
      en: ["Root", "Major 3rd", "Perfect 5th", "Minor 7th"],
      pt: ["Fundamental", "3ª maior", "5ª justa", "7ª menor"],
    },
    category: SEPTIMA,
    description: {
      es: "Tríada mayor con séptima menor. Genera tensión que pide resolver a la tónica — el motor del blues y el jazz.",
      en: "Major triad with a minor seventh. Creates tension that wants to resolve to the tonic — the engine of blues and jazz.",
      pt: "Tríade maior com sétima menor. Gera tensão que pede para resolver na tônica — o motor do blues e do jazz.",
    },
  },
  {
    slug: "semidisminuido",
    name: { es: "Semidisminuido", en: "Half-Diminished 7th", pt: "Meio-Diminuto" },
    symbol: "Cm7♭5",
    intervals: [0, 3, 6, 10],
    degreeLabels: {
      es: ["Fundamental", "3ª menor", "5ª disminuida", "7ª menor"],
      en: ["Root", "Minor 3rd", "Diminished 5th", "Minor 7th"],
      pt: ["Fundamental", "3ª menor", "5ª diminuta", "7ª menor"],
    },
    category: SEPTIMA,
    description: {
      es: "Tríada disminuida con séptima menor. Es el acorde 'ii' típico en progresiones ii-V-i menores del jazz.",
      en: "Diminished triad with a minor seventh. It's the typical 'ii' chord in minor ii-V-i jazz progressions.",
      pt: "Tríade diminuta com sétima menor. É o acorde 'ii' típico em progressões ii-V-i menores do jazz.",
    },
  },
  {
    slug: "septima-disminuida",
    name: { es: "Séptima Disminuida", en: "Diminished 7th", pt: "Sétima Diminuta" },
    symbol: "C°7",
    intervals: [0, 3, 6, 9],
    degreeLabels: {
      es: ["Fundamental", "3ª menor", "5ª disminuida", "7ª disminuida"],
      en: ["Root", "Minor 3rd", "Diminished 5th", "Diminished 7th"],
      pt: ["Fundamental", "3ª menor", "5ª diminuta", "7ª diminuta"],
    },
    category: SEPTIMA,
    description: {
      es: "Tríada disminuida con séptima disminuida (equivalente a una 6ª mayor). Simétrico: cada nota puede actuar como fundamental.",
      en: "Diminished triad with a diminished seventh (equivalent to a major 6th). Symmetrical: each note can act as the root.",
      pt: "Tríade diminuta com sétima diminuta (equivalente a uma 6ª maior). Simétrico: cada nota pode atuar como fundamental.",
    },
  },
];

export function getChordNotes(chord: ChordType): NoteData[] {
  return chord.intervals.map((i) => NOTES[i]);
}
