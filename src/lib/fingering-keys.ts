import type { LocalizedText } from "@/content/notes-data";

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
  /** Nombre visible al pasar el mouse/tocar la llave. */
  nombre: LocalizedText;
}

// Digitación estándar del sistema Boehm (común a saxo alto, tenor y soprano
// en tono escrito). Verificado contra el patrón de enseñanza estándar;
// se recomienda contrastar variantes regionales con un profesor.
export const SAX_KEYS: SaxKey[] = [
  {
    id: "octave",
    hand: "L",
    group: "thumb",
    finger: "thumb",
    x: 32,
    y: 8,
    nombre: { es: "Llave de octava", en: "Octave key", pt: "Chave de oitava" },
  },
  {
    id: "lh1",
    hand: "L",
    group: "main",
    finger: "index",
    x: 30,
    y: 24,
    nombre: { es: "Llave principal 1 — mano izquierda", en: "Main key 1 — left hand", pt: "Chave principal 1 — mão esquerda" },
  },
  {
    id: "lh2",
    hand: "L",
    group: "main",
    finger: "middle",
    x: 30,
    y: 32,
    nombre: { es: "Llave principal 2 — mano izquierda", en: "Main key 2 — left hand", pt: "Chave principal 2 — mão esquerda" },
  },
  {
    id: "lh3",
    hand: "L",
    group: "main",
    finger: "ring",
    x: 30,
    y: 40,
    nombre: { es: "Llave principal 3 — mano izquierda", en: "Main key 3 — left hand", pt: "Chave principal 3 — mão esquerda" },
  },
  {
    id: "bis",
    hand: "L",
    group: "side",
    finger: "index",
    x: 46,
    y: 23,
    nombre: { es: "Llave Bis (Sib)", en: "Bis key (Bb)", pt: "Chave Bis (Sib)" },
  },
  {
    id: "gsharp",
    hand: "L",
    group: "pinky",
    finger: "pinky",
    x: 22,
    y: 46,
    nombre: { es: "Llave de Sol#/Lab", en: "G#/Ab key", pt: "Chave de Sol#/Láb" },
  },
  {
    id: "lowCs",
    hand: "L",
    group: "pinky",
    finger: "pinky",
    x: 22,
    y: 52,
    nombre: { es: "Llave de Do#/Reb grave", en: "Low C#/Db key", pt: "Chave de Dó#/Réb grave" },
  },
  {
    id: "lowB",
    hand: "L",
    group: "pinky",
    finger: "pinky",
    x: 22,
    y: 58,
    nombre: { es: "Llave de Si grave", en: "Low B key", pt: "Chave de Si grave" },
  },
  {
    id: "lowBb",
    hand: "L",
    group: "pinky",
    finger: "pinky",
    x: 22,
    y: 64,
    nombre: { es: "Llave de Sib grave", en: "Low Bb key", pt: "Chave de Sib grave" },
  },
  {
    id: "rh1",
    hand: "R",
    group: "main",
    finger: "index",
    x: 30,
    y: 56,
    nombre: { es: "Llave principal 1 — mano derecha", en: "Main key 1 — right hand", pt: "Chave principal 1 — mão direita" },
  },
  {
    id: "rh2",
    hand: "R",
    group: "main",
    finger: "middle",
    x: 30,
    y: 64,
    nombre: { es: "Llave principal 2 — mano derecha", en: "Main key 2 — right hand", pt: "Chave principal 2 — mão direita" },
  },
  {
    id: "rh3",
    hand: "R",
    group: "main",
    finger: "ring",
    x: 30,
    y: 72,
    nombre: { es: "Llave principal 3 — mano derecha", en: "Main key 3 — right hand", pt: "Chave principal 3 — mão direita" },
  },
  {
    id: "sideFs",
    hand: "R",
    group: "side",
    finger: "index",
    x: 46,
    y: 55,
    nombre: { es: "Llave lateral de Fa#", en: "F# side key", pt: "Chave lateral de Fá#" },
  },
  {
    id: "lowC",
    hand: "R",
    group: "pinky",
    finger: "pinky",
    x: 22,
    y: 80,
    nombre: { es: "Llave de Do grave", en: "Low C key", pt: "Chave de Dó grave" },
  },
  {
    id: "lowEb",
    hand: "R",
    group: "pinky",
    finger: "pinky",
    x: 22,
    y: 86,
    nombre: { es: "Llave de Mib grave", en: "Low Eb key", pt: "Chave de Mib grave" },
  },
];

export const KEY_MAP = Object.fromEntries(SAX_KEYS.map((k) => [k.id, k]));
