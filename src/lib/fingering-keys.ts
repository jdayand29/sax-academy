export type Hand = "L" | "R";
export type KeyGroup = "thumb" | "main" | "side" | "pinky";

export interface SaxKey {
  id: string;
  hand: Hand;
  group: KeyGroup;
  label: string;
  /** Approximate position on the schematic, in percent (0-100) of the diagram viewbox. */
  x: number;
  y: number;
}

// Digitación estándar del sistema Boehm (común a saxo alto, tenor y soprano
// en tono escrito). Verificado contra el patrón de enseñanza estándar;
// se recomienda contrastar variantes regionales con un profesor.
export const SAX_KEYS: SaxKey[] = [
  { id: "octave", hand: "L", group: "thumb", label: "Llave de octava (pulgar izquierdo)", x: 32, y: 8 },

  { id: "lh1", hand: "L", group: "main", label: "Índice izquierdo", x: 30, y: 24 },
  { id: "lh2", hand: "L", group: "main", label: "Medio izquierdo", x: 30, y: 32 },
  { id: "lh3", hand: "L", group: "main", label: "Anular izquierdo", x: 30, y: 40 },

  { id: "bis", hand: "L", group: "side", label: "Llave Bis Bb", x: 46, y: 23 },

  { id: "gsharp", hand: "L", group: "pinky", label: "Llave Sol#/Lab (meñique izq.)", x: 22, y: 46 },
  { id: "lowCs", hand: "L", group: "pinky", label: "Llave Do# grave (meñique izq.)", x: 22, y: 52 },
  { id: "lowB", hand: "L", group: "pinky", label: "Llave Si grave (meñique izq.)", x: 22, y: 58 },
  { id: "lowBb", hand: "L", group: "pinky", label: "Llave Sib grave (meñique izq.)", x: 22, y: 64 },

  { id: "rh1", hand: "R", group: "main", label: "Índice derecho", x: 30, y: 56 },
  { id: "rh2", hand: "R", group: "main", label: "Medio derecho", x: 30, y: 64 },
  { id: "rh3", hand: "R", group: "main", label: "Anular derecho", x: 30, y: 72 },

  { id: "sideFs", hand: "R", group: "side", label: "Llave lateral Fa#", x: 46, y: 55 },

  { id: "lowC", hand: "R", group: "pinky", label: "Llave Do grave (meñique der.)", x: 22, y: 80 },
  { id: "lowEb", hand: "R", group: "pinky", label: "Llave Mib grave (meñique der.)", x: 22, y: 86 },
];

export const KEY_MAP = Object.fromEntries(SAX_KEYS.map((k) => [k.id, k]));
