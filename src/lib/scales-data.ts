import {
  NOTES,
  type NoteData,
  type Difficulty,
  type LocalizedText,
  type LocalizedList,
} from "./notes-data";

export interface ScaleType {
  slug: string;
  name: LocalizedText;
  nameEn: string;
  intervals: number[]; // semitonos desde la tónica (Do4), incluyendo la octava final
  difficulty: Difficulty;
  description: LocalizedText;
  tips: LocalizedList;
}

export const SCALE_TYPES: ScaleType[] = [
  {
    slug: "mayor",
    name: { es: "Escala Mayor", en: "Major Scale", pt: "Escala Maior" },
    nameEn: "Major Scale",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    difficulty: "principiante",
    description: {
      es: "La escala más importante de la música occidental: tono, tono, semitono, tono, tono, tono, semitono. Es la base de casi todo lo que se toca en saxofón.",
      en: "The most important scale in Western music: tone, tone, semitone, tone, tone, tone, semitone. It's the foundation of almost everything played on saxophone.",
      pt: "A escala mais importante da música ocidental: tom, tom, semitom, tom, tom, tom, semitom. É a base de quase tudo o que se toca no saxofone.",
    },
    tips: {
      es: [
        "Practícala primero muy lento, con metrónomo a 60 BPM, una nota por tiempo.",
        "Cuida que Mi-Fa y Si-Do (los semitonos) no se sientan iguales a los tonos enteros.",
      ],
      en: [
        "Practice it very slowly at first, with a metronome at 60 BPM, one note per beat.",
        "Make sure E-F and B-C (the semitones) don't feel the same as the whole tones.",
      ],
      pt: [
        "Pratique-a primeiro bem devagar, com metrônomo a 60 BPM, uma nota por tempo.",
        "Cuide para que Mi-Fá e Si-Dó (os semitons) não soem iguais aos tons inteiros.",
      ],
    },
  },
  {
    slug: "menor-natural",
    name: { es: "Escala Menor Natural", en: "Natural Minor Scale", pt: "Escala Menor Natural" },
    nameEn: "Natural Minor Scale",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    difficulty: "intermedio",
    description: {
      es: "Tiene el mismo patrón de notas que su relativa mayor, pero empezando desde el sexto grado. Suena más oscura y melancólica que la escala mayor.",
      en: "It has the same set of notes as its relative major, but starting from the sixth degree. It sounds darker and more melancholic than the major scale.",
      pt: "Tem o mesmo padrão de notas que sua relativa maior, mas começando a partir do sexto grau. Soa mais escura e melancólica que a escala maior.",
    },
    tips: {
      es: [
        "Compárala tocando primero la escala mayor y luego esta, para notar la diferencia de color.",
        "Es la base de gran parte del repertorio de blues y jazz modal.",
      ],
      en: [
        "Compare it by playing the major scale first and then this one, to notice the difference in color.",
        "It's the foundation of much of the blues and modal jazz repertoire.",
      ],
      pt: [
        "Compare-a tocando primeiro a escala maior e depois esta, para notar a diferença de cor.",
        "É a base de boa parte do repertório de blues e jazz modal.",
      ],
    },
  },
  {
    slug: "menor-armonica",
    name: { es: "Escala Menor Armónica", en: "Harmonic Minor Scale", pt: "Escala Menor Harmônica" },
    nameEn: "Harmonic Minor Scale",
    intervals: [0, 2, 3, 5, 7, 8, 11, 12],
    difficulty: "intermedio",
    description: {
      es: "Igual que la menor natural, pero con el séptimo grado subido medio tono. Ese salto de tono y medio entre el sexto y séptimo grado le da un color muy característico.",
      en: "Same as the natural minor, but with the seventh degree raised by a semitone. That tone-and-a-half leap between the sixth and seventh degrees gives it a very distinctive color.",
      pt: "Igual à menor natural, mas com o sétimo grau subido meio tom. Esse salto de tom e meio entre o sexto e o sétimo grau dá a ela uma cor muito característica.",
    },
    tips: {
      es: [
        "El intervalo aumentado entre el 6º y 7º grado es lo más difícil de afinar: practícalo aislado.",
        "Muy usada en música klezmer, flamenca y de Europa del Este.",
      ],
      en: [
        "The augmented interval between the 6th and 7th degrees is the hardest to tune: practice it in isolation.",
        "Widely used in klezmer, flamenco and Eastern European music.",
      ],
      pt: [
        "O intervalo aumentado entre o 6º e o 7º grau é o mais difícil de afinar: pratique-o isoladamente.",
        "Muito usada em música klezmer, flamenca e do Leste Europeu.",
      ],
    },
  },
  {
    slug: "menor-melodica",
    name: { es: "Escala Menor Melódica", en: "Melodic Minor Scale", pt: "Escala Menor Melódica" },
    nameEn: "Melodic Minor Scale",
    intervals: [0, 2, 3, 5, 7, 9, 11, 12],
    difficulty: "avanzado",
    description: {
      es: "Sube con el sexto y séptimo grado naturales (a diferencia de la armónica), lo que la hace sonar más fluida. En jazz se usa igual de ascenso y descenso.",
      en: "It ascends with natural sixth and seventh degrees (unlike the harmonic minor), which makes it sound smoother. In jazz it's used the same way ascending and descending.",
      pt: "Sobe com o sexto e sétimo graus naturais (diferente da harmônica), o que a faz soar mais fluida. No jazz, é usada da mesma forma na subida e na descida.",
    },
    tips: {
      es: [
        "En música clásica tradicionalmente desciende como menor natural; en jazz se mantiene igual en ambas direcciones.",
        "Es clave para improvisar sobre acordes menores con séptima mayor.",
      ],
      en: [
        "In classical music it traditionally descends like the natural minor; in jazz it stays the same in both directions.",
        "It's key for improvising over minor chords with a major seventh.",
      ],
      pt: [
        "Na música clássica, tradicionalmente desce como a menor natural; no jazz, mantém-se igual nas duas direções.",
        "É essencial para improvisar sobre acordes menores com sétima maior.",
      ],
    },
  },
  {
    slug: "blues",
    name: { es: "Escala Blues", en: "Blues Scale", pt: "Escala Blues" },
    nameEn: "Blues Scale",
    intervals: [0, 3, 5, 6, 7, 10, 12],
    difficulty: "intermedio",
    description: {
      es: "La pentatónica menor con una nota extra, la 'blue note' (el tritono), que le da ese carácter tenso y expresivo tan característico del blues y el jazz.",
      en: "The minor pentatonic scale with one extra note, the 'blue note' (the tritone), which gives it that tense, expressive character so typical of blues and jazz.",
      pt: "A pentatônica menor com uma nota extra, a 'blue note' (o trítono), que dá esse caráter tenso e expressivo tão característico do blues e do jazz.",
    },
    tips: {
      es: [
        "La blue note funciona mejor como nota de paso rápida, no sostenida.",
        "Escucha a Charlie Parker o David Sanborn usándola para entender su fraseo.",
      ],
      en: [
        "The blue note works best as a quick passing note, not a sustained one.",
        "Listen to Charlie Parker or David Sanborn using it to understand their phrasing.",
      ],
      pt: [
        "A blue note funciona melhor como nota de passagem rápida, não sustentada.",
        "Ouça Charlie Parker ou David Sanborn usando-a para entender seu fraseado.",
      ],
    },
  },
  {
    slug: "pentatonica",
    name: { es: "Escala Pentatónica Mayor", en: "Major Pentatonic Scale", pt: "Escala Pentatônica Maior" },
    nameEn: "Major Pentatonic Scale",
    intervals: [0, 2, 4, 7, 9, 12],
    difficulty: "principiante",
    description: {
      es: "Cinco notas, sin semitonos: quita el 4º y 7º grado de la escala mayor. Suena siempre 'bien' incluso improvisando libremente, por eso es ideal para empezar a improvisar.",
      en: "Five notes, no semitones: remove the 4th and 7th degrees of the major scale. It always sounds 'right' even when improvising freely, which is why it's ideal for getting started with improvisation.",
      pt: "Cinco notas, sem semitons: remove o 4º e o 7º grau da escala maior. Sempre soa 'bem' mesmo improvisando livremente, por isso é ideal para começar a improvisar.",
    },
    tips: {
      es: [
        "Ideal para tus primeras improvisaciones libres sobre una base de acompañamiento.",
        "Prueba a tocarla en distintos órdenes rítmicos, no solo de forma ascendente/descendente.",
      ],
      en: [
        "Ideal for your first free improvisations over a backing track.",
        "Try playing it in different rhythmic orders, not just ascending/descending.",
      ],
      pt: [
        "Ideal para suas primeiras improvisações livres sobre uma base de acompanhamento.",
        "Experimente tocá-la em diferentes ordens rítmicas, não só de forma ascendente/descendente.",
      ],
    },
  },
  {
    slug: "cromatica",
    name: { es: "Escala Cromática", en: "Chromatic Scale", pt: "Escala Cromática" },
    nameEn: "Chromatic Scale",
    intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    difficulty: "avanzado",
    description: {
      es: "Los doce semitonos, sin excepción. No pertenece a ninguna tonalidad — es el mejor ejercicio para dominar todas las digitaciones y llaves auxiliares en secuencia.",
      en: "All twelve semitones, without exception. It doesn't belong to any key — it's the best exercise for mastering every fingering and auxiliary key in sequence.",
      pt: "Os doze semitons, sem exceção. Não pertence a nenhuma tonalidade — é o melhor exercício para dominar todas as digitações e chaves auxiliares em sequência.",
    },
    tips: {
      es: [
        "Excelente calentamiento diario: fuerza a usar todas las llaves laterales y de meñique.",
        "Practícala en negras primero, luego en corcheas, siempre con metrónomo.",
      ],
      en: [
        "An excellent daily warm-up: it forces you to use every side and pinky key.",
        "Practice it in quarter notes first, then in eighth notes, always with a metronome.",
      ],
      pt: [
        "Excelente aquecimento diário: obriga a usar todas as chaves laterais e de mindinho.",
        "Pratique-a primeiro em semínimas, depois em colcheias, sempre com metrônomo.",
      ],
    },
  },
];

export function getScaleBySlug(slug: string) {
  return SCALE_TYPES.find((s) => s.slug === slug);
}

export function getScaleNotes(scale: ScaleType): NoteData[] {
  return scale.intervals.map((i) => NOTES[i]);
}
