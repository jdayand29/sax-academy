import { NOTES, type NoteData, type Difficulty } from "./notes-data";

export interface ScaleType {
  slug: string;
  nameEs: string;
  nameEn: string;
  intervals: number[]; // semitonos desde la tónica (Do4), incluyendo la octava final
  difficulty: Difficulty;
  description: string;
  tips: string[];
}

export const SCALE_TYPES: ScaleType[] = [
  {
    slug: "mayor",
    nameEs: "Escala Mayor",
    nameEn: "Major Scale",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    difficulty: "principiante",
    description:
      "La escala más importante de la música occidental: tono, tono, semitono, tono, tono, tono, semitono. Es la base de casi todo lo que se toca en saxofón.",
    tips: [
      "Practícala primero muy lento, con metrónomo a 60 BPM, una nota por tiempo.",
      "Cuida que Mi-Fa y Si-Do (los semitonos) no se sientan iguales a los tonos enteros.",
    ],
  },
  {
    slug: "menor-natural",
    nameEs: "Escala Menor Natural",
    nameEn: "Natural Minor Scale",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    difficulty: "intermedio",
    description:
      "Tiene el mismo patrón de notas que su relativa mayor, pero empezando desde el sexto grado. Suena más oscura y melancólica que la escala mayor.",
    tips: [
      "Compárala tocando primero la escala mayor y luego esta, para notar la diferencia de color.",
      "Es la base de gran parte del repertorio de blues y jazz modal.",
    ],
  },
  {
    slug: "menor-armonica",
    nameEs: "Escala Menor Armónica",
    nameEn: "Harmonic Minor Scale",
    intervals: [0, 2, 3, 5, 7, 8, 11, 12],
    difficulty: "intermedio",
    description:
      "Igual que la menor natural, pero con el séptimo grado subido medio tono. Ese salto de tono y medio entre el sexto y séptimo grado le da un color muy característico.",
    tips: [
      "El intervalo aumentado entre el 6º y 7º grado es lo más difícil de afinar: practícalo aislado.",
      "Muy usada en música klezmer, flamenca y de Europa del Este.",
    ],
  },
  {
    slug: "menor-melodica",
    nameEs: "Escala Menor Melódica",
    nameEn: "Melodic Minor Scale",
    intervals: [0, 2, 3, 5, 7, 9, 11, 12],
    difficulty: "avanzado",
    description:
      "Sube con el sexto y séptimo grado naturales (a diferencia de la armónica), lo que la hace sonar más fluida. En jazz se usa igual de ascenso y descenso.",
    tips: [
      "En música clásica tradicionalmente desciende como menor natural; en jazz se mantiene igual en ambas direcciones.",
      "Es clave para improvisar sobre acordes menores con séptima mayor.",
    ],
  },
  {
    slug: "blues",
    nameEs: "Escala Blues",
    nameEn: "Blues Scale",
    intervals: [0, 3, 5, 6, 7, 10, 12],
    difficulty: "intermedio",
    description:
      "La pentatónica menor con una nota extra, la 'blue note' (el tritono), que le da ese carácter tenso y expresivo tan característico del blues y el jazz.",
    tips: [
      "La blue note funciona mejor como nota de paso rápida, no sostenida.",
      "Escucha a Charlie Parker o David Sanborn usándola para entender su fraseo.",
    ],
  },
  {
    slug: "pentatonica",
    nameEs: "Escala Pentatónica Mayor",
    nameEn: "Major Pentatonic Scale",
    intervals: [0, 2, 4, 7, 9, 12],
    difficulty: "principiante",
    description:
      "Cinco notas, sin semitonos: quita el 4º y 7º grado de la escala mayor. Suena siempre 'bien' incluso improvisando libremente, por eso es ideal para empezar a improvisar.",
    tips: [
      "Ideal para tus primeras improvisaciones libres sobre una base de acompañamiento.",
      "Prueba a tocarla en distintos órdenes rítmicos, no solo de forma ascendente/descendente.",
    ],
  },
  {
    slug: "cromatica",
    nameEs: "Escala Cromática",
    nameEn: "Chromatic Scale",
    intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    difficulty: "avanzado",
    description:
      "Los doce semitonos, sin excepción. No pertenece a ninguna tonalidad — es el mejor ejercicio para dominar todas las digitaciones y llaves auxiliares en secuencia.",
    tips: [
      "Excelente calentamiento diario: fuerza a usar todas las llaves laterales y de meñique.",
      "Practícala en negras primero, luego en corcheas, siempre con metrónomo.",
    ],
  },
];

export function getScaleBySlug(slug: string) {
  return SCALE_TYPES.find((s) => s.slug === slug);
}

export function getScaleNotes(scale: ScaleType): NoteData[] {
  return scale.intervals.map((i) => NOTES[i]);
}
