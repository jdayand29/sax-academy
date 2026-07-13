import type { AppLocale } from "@/i18n/routing";

export type Difficulty = "principiante" | "intermedio" | "avanzado";
export type LocalizedText = Record<AppLocale, string>;
export type LocalizedList = Record<AppLocale, string[]>;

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
  explanation: LocalizedText;
  tips: LocalizedList;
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
    explanation: {
      es: "El Do grave es la primera nota que exige control fino del meñique derecho: mientras las tres llaves principales de cada mano permanecen cerradas, el meñique derecho se desliza hasta la llave de Do grave sin tensar el resto de la mano.",
      en: "Low C is the first note that demands fine control of the right pinky: while the three main keys on each hand stay closed, the right pinky slides to the low C key without tensing the rest of the hand.",
      pt: "O Dó grave é a primeira nota que exige controle fino do mindinho direito: enquanto as três chaves principais de cada mão permanecem fechadas, o mindinho direito desliza até a chave de Dó grave sem tensionar o resto da mão.",
    },
    tips: {
      es: [
        "Mantén la muñeca derecha relajada; el meñique se mueve solo, no toda la mano.",
        "Sopla con apoyo de diafragma constante para evitar que la nota se apague.",
        "Practica alternando Re–Do lentamente para ganar independencia del meñique.",
      ],
      en: [
        "Keep your right wrist relaxed; only the pinky moves, not the whole hand.",
        "Blow with steady diaphragm support so the note doesn't die out.",
        "Practice alternating D–C slowly to build pinky independence.",
      ],
      pt: [
        "Mantenha o pulso direito relaxado; só o mindinho se move, não a mão toda.",
        "Sopre com apoio constante do diafragma para evitar que a nota se apague.",
        "Pratique alternando Ré–Dó lentamente para ganhar independência do mindinho.",
      ],
    },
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
    explanation: {
      es: "Do# es una excepción al patrón habitual: la mano derecha se levanta por completo y solo la izquierda, junto con una llave del meñique izquierdo, produce la nota.",
      en: "C# is an exception to the usual pattern: the right hand lifts completely off, and only the left hand, together with a left-pinky key, produces the note.",
      pt: "Dó# é uma exceção ao padrão habitual: a mão direita se levanta completamente e só a esquerda, junto com uma chave do mindinho esquerdo, produz a nota.",
    },
    tips: {
      es: [
        "No dejes que la mano derecha 'flote' lejos de las llaves: debe quedar lista para volver a Re o Do.",
        "Cuida la afinación, esta nota tiende a sonar ligeramente alta en muchos saxofones.",
      ],
      en: [
        "Don't let the right hand drift far from the keys: it should stay ready to return to D or C.",
        "Watch your intonation — this note tends to sound slightly sharp on many saxophones.",
      ],
      pt: [
        "Não deixe a mão direita 'flutuar' longe das chaves: ela deve ficar pronta para voltar a Ré ou Dó.",
        "Cuide da afinação: essa nota tende a soar levemente aguda em muitos saxofones.",
      ],
    },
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
    explanation: {
      es: "Re es la nota 'ancla' del registro grave: las seis llaves principales (tres de cada mano) se cierran y no se necesita ninguna llave auxiliar. Es un gran punto de referencia para revisar la posición de las manos.",
      en: "D is the 'anchor' note of the low register: all six main keys (three per hand) are closed and no auxiliary key is needed. It's a great reference point for checking hand position.",
      pt: "Ré é a nota 'âncora' do registro grave: as seis chaves principais (três de cada mão) ficam fechadas e nenhuma chave auxiliar é necessária. É um ótimo ponto de referência para revisar a posição das mãos.",
    },
    tips: {
      es: [
        "Verifica que los dedos cubran el centro de cada llave, no el borde.",
        "Los pulgares sostienen el peso del instrumento; no deben presionar llaves.",
      ],
      en: [
        "Make sure your fingers cover the center of each key, not the edge.",
        "Your thumbs support the weight of the instrument; they shouldn't press any keys.",
      ],
      pt: [
        "Verifique se os dedos cobrem o centro de cada chave, não a borda.",
        "Os polegares sustentam o peso do instrumento; eles não devem pressionar chaves.",
      ],
    },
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
    explanation: {
      es: "Mib grave parte de la digitación de Re y añade la llave de meñique derecho de Mib, abriendo un pequeño orificio adicional que sube el tono un semitono.",
      en: "Low Eb starts from the D fingering and adds the right-pinky Eb key, opening a small extra tone hole that raises the pitch by a semitone.",
      pt: "Mib grave parte da digitação de Ré e acrescenta a chave do mindinho direito de Mib, abrindo um pequeno orifício adicional que sobe o tom em meio tom.",
    },
    tips: {
      es: [
        "Añade la llave con el meñique sin mover el resto de la mano derecha.",
        "Escucha la diferencia de timbre respecto a Re: debe sonar más brillante.",
      ],
      en: [
        "Add the key with your pinky without moving the rest of the right hand.",
        "Listen for the timbre difference compared to D: it should sound brighter.",
      ],
      pt: [
        "Acrescente a chave com o mindinho sem mover o resto da mão direita.",
        "Escute a diferença de timbre em relação a Ré: deve soar mais brilhante.",
      ],
    },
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
    explanation: {
      es: "Mi se obtiene levantando el anular derecho de la digitación de Re. Es una de las primeras notas donde el alumno practica levantar un dedo mientras los demás permanecen firmes.",
      en: "E is obtained by lifting the right ring finger from the D fingering. It's one of the first notes where students practice lifting one finger while the others stay firm.",
      pt: "Mi se obtém levantando o anular direito a partir da digitação de Ré. É uma das primeiras notas em que o aluno pratica levantar um dedo enquanto os demais permanecem firmes.",
    },
    tips: {
      es: [
        "Levanta el anular derecho solo unos milímetros, sin abrir toda la mano.",
        "Compara el sonido con Re: Mi debe sonar más claro y estable.",
      ],
      en: [
        "Lift the right ring finger just a few millimeters, without opening the whole hand.",
        "Compare the sound with D: E should sound clearer and more stable.",
      ],
      pt: [
        "Levante o anular direito apenas alguns milímetros, sem abrir a mão toda.",
        "Compare o som com Ré: Mi deve soar mais claro e estável.",
      ],
    },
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
    explanation: {
      es: "Fa mantiene las tres llaves de la mano izquierda y solo el índice derecho en la mano derecha. Es una digitación muy usada como puente entre escalas.",
      en: "F keeps the three left-hand keys and only the right index finger on the right hand. It's a fingering commonly used as a bridge between scales.",
      pt: "Fá mantém as três chaves da mão esquerda e apenas o indicador direito na mão direita. É uma digitação muito usada como ponte entre escalas.",
    },
    tips: {
      es: [
        "El índice derecho debe quedar perpendicular a la llave para un cierre hermético.",
        "Practica ligados Fa-Mi-Re para trabajar la coordinación de la mano derecha.",
      ],
      en: [
        "The right index finger should sit perpendicular to the key for an airtight seal.",
        "Practice F-E-D slurs to work on right-hand coordination.",
      ],
      pt: [
        "O indicador direito deve ficar perpendicular à chave para um fechamento hermético.",
        "Pratique ligados Fá-Mi-Ré para trabalhar a coordenação da mão direita.",
      ],
    },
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
    explanation: {
      es: "Fa# introduce la llave lateral derecha: con la mano derecha completamente abierta, el lateral del índice activa una llave adicional en el costado del instrumento.",
      en: "F# introduces the right side key: with the right hand fully open, the side of the index finger activates an extra key on the side of the instrument.",
      pt: "Fá# introduz a chave lateral direita: com a mão direita completamente aberta, a lateral do indicador aciona uma chave adicional na lateral do instrumento.",
    },
    tips: {
      es: [
        "La llave lateral se toca con el costado del índice, no con la yema.",
        "Mantén el codo derecho ligeramente separado del cuerpo para llegar cómodo a la llave lateral.",
      ],
      en: [
        "The side key is played with the side of the index finger, not the fingertip.",
        "Keep your right elbow slightly away from your body to reach the side key comfortably.",
      ],
      pt: [
        "A chave lateral é tocada com a lateral do indicador, não com a ponta do dedo.",
        "Mantenha o cotovelo direito levemente afastado do corpo para alcançar a chave lateral com conforto.",
      ],
    },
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
    explanation: {
      es: "Sol usa únicamente las tres llaves de la mano izquierda. Suele ser, junto con La y Si, una de las primeras tres notas que se enseñan al empezar el saxofón.",
      en: "G uses only the three left-hand keys. Along with A and B, it's usually one of the first three notes taught when starting the saxophone.",
      pt: "Sol usa apenas as três chaves da mão esquerda. Costuma ser, junto com Lá e Si, uma das três primeiras notas ensinadas ao começar no saxofone.",
    },
    tips: {
      es: [
        "La mano derecha permanece relajada y cerca de sus llaves, lista para la siguiente nota.",
        "Es ideal para los primeros ejercicios de sonido largo y control de aire.",
      ],
      en: [
        "The right hand stays relaxed and close to its keys, ready for the next note.",
        "It's ideal for the first long-tone and breath-control exercises.",
      ],
      pt: [
        "A mão direita permanece relaxada e próxima às suas chaves, pronta para a próxima nota.",
        "É ideal para os primeiros exercícios de som longo e controle de ar.",
      ],
    },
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
    explanation: {
      es: "Sol#/Lab añade la llave de meñique izquierdo a la digitación de Sol, activada con un pequeño movimiento lateral del meñique.",
      en: "G#/Ab adds the left-pinky key to the G fingering, activated with a small sideways movement of the pinky.",
      pt: "Sol#/Láb acrescenta a chave do mindinho esquerdo à digitação de Sol, acionada com um pequeno movimento lateral do mindinho.",
    },
    tips: {
      es: [
        "El meñique izquierdo se desliza, no 'salta', entre la llave de Sol# y las demás.",
        "Frecuente en escalas menores: practícala junto a Sol y La.",
      ],
      en: [
        "The left pinky slides, rather than 'jumps,' between the G# key and the others.",
        "Common in minor scales: practice it together with G and A.",
      ],
      pt: [
        "O mindinho esquerdo desliza, não 'pula', entre a chave de Sol# e as demais.",
        "Frequente em escalas menores: pratique-a junto com Sol e Lá.",
      ],
    },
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
    explanation: {
      es: "La se toca levantando el anular izquierdo respecto a Sol. Es la nota de afinación estándar (440 Hz) y suele ser la referencia para afinar el instrumento.",
      en: "A is played by lifting the left ring finger relative to G. It's the standard tuning note (440 Hz) and is usually the reference for tuning the instrument.",
      pt: "Lá se toca levantando o anular esquerdo em relação a Sol. É a nota de afinação padrão (440 Hz) e costuma ser a referência para afinar o instrumento.",
    },
    tips: {
      es: [
        "Usa esta nota para practicar con el afinador: es el punto de referencia universal (A4 = 440 Hz).",
        "Cuida que el índice y medio izquierdos no se levanten al soltar el anular.",
      ],
      en: [
        "Use this note to practice with the tuner: it's the universal reference point (A4 = 440 Hz).",
        "Make sure the left index and middle fingers don't lift when you release the ring finger.",
      ],
      pt: [
        "Use esta nota para praticar com o afinador: é o ponto de referência universal (A4 = 440 Hz).",
        "Cuide para que o indicador e o médio esquerdos não se levantem ao soltar o anular.",
      ],
    },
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
    explanation: {
      es: "Sib (en su digitación más habitual para principiantes) usa la llave 'bis', una pequeña llave lateral que se toca con el mismo índice izquierdo sin necesidad de mover la mano derecha.",
      en: "Bb (in its most common beginner fingering) uses the 'bis' key, a small side key played with the same left index finger, without needing to move the right hand.",
      pt: "Sib (em sua digitação mais comum para iniciantes) usa a chave 'bis', uma pequena chave lateral tocada com o mesmo indicador esquerdo, sem precisar mover a mão direita.",
    },
    tips: {
      es: [
        "La llave bis se presiona con la parte superior del índice mientras el dedo sigue tapando su llave principal.",
        "Existen digitaciones alternativas de Sib; esta (bis) es la más recomendada para empezar.",
      ],
      en: [
        "The bis key is pressed with the top of the index finger while the finger still covers its main key.",
        "There are alternative Bb fingerings; this one (bis) is the most recommended to start with.",
      ],
      pt: [
        "A chave bis é pressionada com a parte superior do indicador enquanto o dedo continua cobrindo sua chave principal.",
        "Existem digitações alternativas de Sib; esta (bis) é a mais recomendada para começar.",
      ],
    },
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
    explanation: {
      es: "Si usa solo el índice izquierdo. Junto con La y Sol, forma el primer trío de notas que casi todos los métodos de iniciación enseñan.",
      en: "B uses only the left index finger. Along with A and G, it forms the first trio of notes that almost every beginner method teaches.",
      pt: "Si usa apenas o indicador esquerdo. Junto com Lá e Sol, forma o primeiro trio de notas que quase todos os métodos de iniciação ensinam.",
    },
    tips: {
      es: [
        "Cuida que el dedo cubra bien la llave: al ser una sola llave, las fugas de aire se notan mucho.",
        "Excelente nota para practicar la embocadura antes de sumar más dedos.",
      ],
      en: [
        "Make sure the finger fully covers the key: since it's a single key, air leaks are very noticeable.",
        "A great note for practicing your embouchure before adding more fingers.",
      ],
      pt: [
        "Cuide para que o dedo cubra bem a chave: por ser uma única chave, os vazamentos de ar ficam muito perceptíveis.",
        "Ótima nota para praticar a embocadura antes de somar mais dedos.",
      ],
    },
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
    explanation: {
      es: "Do central es la primera nota del segundo registro: se toma la misma digitación de Si y se añade la llave de octava con el pulgar izquierdo, lo que 'salta' la nota una octava completa arriba.",
      en: "Middle C is the first note of the second register: you take the same fingering as B and add the octave key with the left thumb, which 'jumps' the note a full octave up.",
      pt: "Dó central é a primeira nota do segundo registro: usa-se a mesma digitação de Si e acrescenta-se a chave de oitava com o polegar esquerdo, o que 'salta' a nota uma oitava inteira acima.",
    },
    tips: {
      es: [
        "El pulgar izquierdo presiona la llave de octava con un movimiento pequeño, sin cambiar el apoyo del instrumento.",
        "Si la nota 'chilla' o se rompe, revisa la presión de aire antes que la digitación.",
      ],
      en: [
        "The left thumb presses the octave key with a small motion, without changing how the instrument rests on it.",
        "If the note squeaks or breaks, check your air pressure before the fingering.",
      ],
      pt: [
        "O polegar esquerdo pressiona a chave de oitava com um movimento pequeno, sem mudar o apoio do instrumento.",
        "Se a nota 'chiar' ou quebrar, revise a pressão de ar antes da digitação.",
      ],
    },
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
