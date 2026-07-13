export type Difficulty = "principiante" | "intermedio" | "avanzado";

export interface NoteData {
  id: string; // e.g. "C4", "Cs4"
  slug: string; // URL slug, e.g. "do", "do-sostenido"
  pitchClass: string; // "C", "C#"
  octave: number;
  nameEs: string; // "Do"
  nameEn: string; // "C"
  sharpEs?: string; // "Do#"
  sharpEn?: string; // "C#"
  flatEs?: string; // "Reb"
  flatEn?: string; // "Db"
  frequency: number;
  difficulty: Difficulty;
  explanation: string;
  tips: string[];
  audio: string;
  fingering: string[]; // ids from SAX_KEYS
  isSharp: boolean;
}

export const NOTES: NoteData[] = [
  {
    id: "C4",
    slug: "do",
    pitchClass: "C",
    octave: 4,
    nameEs: "Do",
    nameEn: "C",
    frequency: 261.63,
    difficulty: "intermedio",
    explanation:
      "El Do grave es la primera nota que exige control fino del meñique derecho: mientras las tres llaves principales de cada mano permanecen cerradas, el meñique derecho se desliza hasta la llave de Do grave sin tensar el resto de la mano.",
    tips: [
      "Mantén la muñeca derecha relajada; el meñique se mueve solo, no toda la mano.",
      "Sopla con apoyo de diafragma constante para evitar que la nota se apague.",
      "Practica alternando Re–Do lentamente para ganar independencia del meñique.",
    ],
    audio: "/audio/notes/C4.m4a",
    fingering: ["lh1", "lh2", "lh3", "rh1", "rh2", "rh3", "lowC"],
    isSharp: false,
  },
  {
    id: "Cs4",
    slug: "do-sostenido",
    pitchClass: "C#",
    octave: 4,
    nameEs: "Do",
    nameEn: "C",
    sharpEs: "Do#",
    sharpEn: "C#",
    flatEs: "Reb",
    flatEn: "Db",
    frequency: 277.18,
    difficulty: "intermedio",
    explanation:
      "Do# es una excepción al patrón habitual: la mano derecha se levanta por completo y solo la izquierda, junto con una llave del meñique izquierdo, produce la nota.",
    tips: [
      "No dejes que la mano derecha 'flote' lejos de las llaves: debe quedar lista para volver a Re o Do.",
      "Cuida la afinación, esta nota tiende a sonar ligeramente alta en muchos saxofones.",
    ],
    audio: "/audio/notes/Cs4.m4a",
    fingering: ["lh1", "lh2", "lh3", "lowCs"],
    isSharp: true,
  },
  {
    id: "D4",
    slug: "re",
    pitchClass: "D",
    octave: 4,
    nameEs: "Re",
    nameEn: "D",
    frequency: 293.66,
    difficulty: "principiante",
    explanation:
      "Re es la nota 'ancla' del registro grave: las seis llaves principales (tres de cada mano) se cierran y no se necesita ninguna llave auxiliar. Es un gran punto de referencia para revisar la posición de las manos.",
    tips: [
      "Verifica que los dedos cubran el centro de cada llave, no el borde.",
      "Los pulgares sostienen el peso del instrumento; no deben presionar llaves.",
    ],
    audio: "/audio/notes/D4.m4a",
    fingering: ["lh1", "lh2", "lh3", "rh1", "rh2", "rh3"],
    isSharp: false,
  },
  {
    id: "Ds4",
    slug: "re-sostenido",
    pitchClass: "D#",
    octave: 4,
    nameEs: "Re",
    nameEn: "D",
    sharpEs: "Re#",
    sharpEn: "D#",
    flatEs: "Mib",
    flatEn: "Eb",
    frequency: 311.13,
    difficulty: "intermedio",
    explanation:
      "Mib grave parte de la digitación de Re y añade la llave de meñique derecho de Mib, abriendo un pequeño orificio adicional que sube el tono un semitono.",
    tips: [
      "Añade la llave con el meñique sin mover el resto de la mano derecha.",
      "Escucha la diferencia de timbre respecto a Re: debe sonar más brillante.",
    ],
    audio: "/audio/notes/Ds4.m4a",
    fingering: ["lh1", "lh2", "lh3", "rh1", "rh2", "rh3", "lowEb"],
    isSharp: true,
  },
  {
    id: "E4",
    slug: "mi",
    pitchClass: "E",
    octave: 4,
    nameEs: "Mi",
    nameEn: "E",
    frequency: 329.63,
    difficulty: "principiante",
    explanation:
      "Mi se obtiene levantando el anular derecho de la digitación de Re. Es una de las primeras notas donde el alumno practica levantar un dedo mientras los demás permanecen firmes.",
    tips: [
      "Levanta el anular derecho solo unos milímetros, sin abrir toda la mano.",
      "Compara el sonido con Re: Mi debe sonar más claro y estable.",
    ],
    audio: "/audio/notes/E4.m4a",
    fingering: ["lh1", "lh2", "lh3", "rh1", "rh2"],
    isSharp: false,
  },
  {
    id: "F4",
    slug: "fa",
    pitchClass: "F",
    octave: 4,
    nameEs: "Fa",
    nameEn: "F",
    frequency: 349.23,
    difficulty: "principiante",
    explanation:
      "Fa mantiene las tres llaves de la mano izquierda y solo el índice derecho en la mano derecha. Es una digitación muy usada como puente entre escalas.",
    tips: [
      "El índice derecho debe quedar perpendicular a la llave para un cierre hermético.",
      "Practica ligados Fa-Mi-Re para trabajar la coordinación de la mano derecha.",
    ],
    audio: "/audio/notes/F4.m4a",
    fingering: ["lh1", "lh2", "lh3", "rh1"],
    isSharp: false,
  },
  {
    id: "Fs4",
    slug: "fa-sostenido",
    pitchClass: "F#",
    octave: 4,
    nameEs: "Fa",
    nameEn: "F",
    sharpEs: "Fa#",
    sharpEn: "F#",
    flatEs: "Solb",
    flatEn: "Gb",
    frequency: 369.99,
    difficulty: "intermedio",
    explanation:
      "Fa# introduce la llave lateral derecha: con la mano derecha completamente abierta, el lateral del índice activa una llave adicional en el costado del instrumento.",
    tips: [
      "La llave lateral se toca con el costado del índice, no con la yema.",
      "Mantén el codo derecho ligeramente separado del cuerpo para llegar cómodo a la llave lateral.",
    ],
    audio: "/audio/notes/Fs4.m4a",
    fingering: ["lh1", "lh2", "lh3", "sideFs"],
    isSharp: true,
  },
  {
    id: "G4",
    slug: "sol",
    pitchClass: "G",
    octave: 4,
    nameEs: "Sol",
    nameEn: "G",
    frequency: 392.0,
    difficulty: "principiante",
    explanation:
      "Sol usa únicamente las tres llaves de la mano izquierda. Suele ser, junto con La y Si, una de las primeras tres notas que se enseñan al empezar el saxofón.",
    tips: [
      "La mano derecha permanece relajada y cerca de sus llaves, lista para la siguiente nota.",
      "Es ideal para los primeros ejercicios de sonido largo y control de aire.",
    ],
    audio: "/audio/notes/G4.m4a",
    fingering: ["lh1", "lh2", "lh3"],
    isSharp: false,
  },
  {
    id: "Gs4",
    slug: "sol-sostenido",
    pitchClass: "G#",
    octave: 4,
    nameEs: "Sol",
    nameEn: "G",
    sharpEs: "Sol#",
    sharpEn: "G#",
    flatEs: "Lab",
    flatEn: "Ab",
    frequency: 415.3,
    difficulty: "intermedio",
    explanation:
      "Sol#/Lab añade la llave de meñique izquierdo a la digitación de Sol, activada con un pequeño movimiento lateral del meñique.",
    tips: [
      "El meñique izquierdo se desliza, no 'salta', entre la llave de Sol# y las demás.",
      "Frecuente en escalas menores: practícala junto a Sol y La.",
    ],
    audio: "/audio/notes/Gs4.m4a",
    fingering: ["lh1", "lh2", "lh3", "gsharp"],
    isSharp: true,
  },
  {
    id: "A4",
    slug: "la",
    pitchClass: "A",
    octave: 4,
    nameEs: "La",
    nameEn: "A",
    frequency: 440.0,
    difficulty: "principiante",
    explanation:
      "La se toca levantando el anular izquierdo respecto a Sol. Es la nota de afinación estándar (440 Hz) y suele ser la referencia para afinar el instrumento.",
    tips: [
      "Usa esta nota para practicar con el afinador: es el punto de referencia universal (A4 = 440 Hz).",
      "Cuida que el índice y medio izquierdos no se levanten al soltar el anular.",
    ],
    audio: "/audio/notes/A4.m4a",
    fingering: ["lh1", "lh2"],
    isSharp: false,
  },
  {
    id: "As4",
    slug: "la-sostenido",
    pitchClass: "A#",
    octave: 4,
    nameEs: "La",
    nameEn: "A",
    sharpEs: "La#",
    sharpEn: "A#",
    flatEs: "Sib",
    flatEn: "Bb",
    frequency: 466.16,
    difficulty: "intermedio",
    explanation:
      "Sib (en su digitación más habitual para principiantes) usa la llave 'bis', una pequeña llave lateral que se toca con el mismo índice izquierdo sin necesidad de mover la mano derecha.",
    tips: [
      "La llave bis se presiona con la parte superior del índice mientras el dedo sigue tapando su llave principal.",
      "Existen digitaciones alternativas de Sib; esta (bis) es la más recomendada para empezar.",
    ],
    audio: "/audio/notes/As4.m4a",
    fingering: ["lh1", "lh2", "bis"],
    isSharp: true,
  },
  {
    id: "B4",
    slug: "si",
    pitchClass: "B",
    octave: 4,
    nameEs: "Si",
    nameEn: "B",
    frequency: 493.88,
    difficulty: "principiante",
    explanation:
      "Si usa solo el índice izquierdo. Junto con La y Sol, forma el primer trío de notas que casi todos los métodos de iniciación enseñan.",
    tips: [
      "Cuida que el dedo cubra bien la llave: al ser una sola llave, las fugas de aire se notan mucho.",
      "Excelente nota para practicar la embocadura antes de sumar más dedos.",
    ],
    audio: "/audio/notes/B4.m4a",
    fingering: ["lh1"],
    isSharp: false,
  },
  {
    id: "C5",
    slug: "do-central",
    pitchClass: "C",
    octave: 5,
    nameEs: "Do",
    nameEn: "C",
    frequency: 523.25,
    difficulty: "principiante",
    explanation:
      "Do central es la primera nota del segundo registro: se toma la misma digitación de Si y se añade la llave de octava con el pulgar izquierdo, lo que 'salta' la nota una octava completa arriba.",
    tips: [
      "El pulgar izquierdo presiona la llave de octava con un movimiento pequeño, sin cambiar el apoyo del instrumento.",
      "Si la nota 'chilla' o se rompe, revisa la presión de aire antes que la digitación.",
    ],
    audio: "/audio/notes/C5.m4a",
    fingering: ["lh1", "octave"],
    isSharp: false,
  },
];

export function getNoteBySlug(slug: string) {
  return NOTES.find((n) => n.slug === slug);
}

export function getAdjacentNotes(id: string) {
  const idx = NOTES.findIndex((n) => n.id === id);
  return {
    prev: idx > 0 ? NOTES[idx - 1] : null,
    next: idx < NOTES.length - 1 ? NOTES[idx + 1] : null,
  };
}
