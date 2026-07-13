export type Hand = "L" | "R";
export type KeyGroup = "thumb" | "main" | "side" | "pinky";
export type Finger = "thumb" | "index" | "middle" | "ring" | "pinky";

export interface SaxKey {
  id: string;
  hand: Hand;
  group: KeyGroup;
  finger: Finger;
  /** Approximate position on the schematic, in percent (0-100) of the diagram viewbox. */
  x: number;
  y: number;
}

// Digitación estándar del sistema Boehm (común a saxo alto, tenor y soprano
// en tono escrito). Verificado contra el patrón de enseñanza estándar;
// se recomienda contrastar variantes regionales con un profesor.
export const SAX_KEYS: SaxKey[] = [
  { id: "octave", hand: "L", group: "thumb", finger: "thumb", x: 32, y: 8 },

  { id: "lh1", hand: "L", group: "main", finger: "index", x: 30, y: 24 },
  { id: "lh2", hand: "L", group: "main", finger: "middle", x: 30, y: 32 },
  { id: "lh3", hand: "L", group: "main", finger: "ring", x: 30, y: 40 },

  { id: "bis", hand: "L", group: "side", finger: "index", x: 46, y: 23 },

  { id: "gsharp", hand: "L", group: "pinky", finger: "pinky", x: 22, y: 46 },
  { id: "lowCs", hand: "L", group: "pinky", finger: "pinky", x: 22, y: 52 },
  { id: "lowB", hand: "L", group: "pinky", finger: "pinky", x: 22, y: 58 },
  { id: "lowBb", hand: "L", group: "pinky", finger: "pinky", x: 22, y: 64 },

  { id: "rh1", hand: "R", group: "main", finger: "index", x: 30, y: 56 },
  { id: "rh2", hand: "R", group: "main", finger: "middle", x: 30, y: 64 },
  { id: "rh3", hand: "R", group: "main", finger: "ring", x: 30, y: 72 },

  { id: "sideFs", hand: "R", group: "side", finger: "index", x: 46, y: 55 },

  { id: "lowC", hand: "R", group: "pinky", finger: "pinky", x: 22, y: 80 },
  { id: "lowEb", hand: "R", group: "pinky", finger: "pinky", x: 22, y: 86 },
];

export const KEY_MAP = Object.fromEntries(SAX_KEYS.map((k) => [k.id, k]));
