import type { Unidad } from "./lesson-types";

/**
 * Reconciliación formal con docs/product-design-v1.md: el sistema de
 * aprendizaje original trataba "Primeras notas" y "Primera canción" como
 * etapas separadas (2 y 3). El diseño de Aprender (Fase 2) decidió fusionar
 * la canción como la lección de cierre de su unidad, no como una etapa
 * aparte — esta es esa fusión reflejada en el contenido real.
 */
export const UNITS: Unidad[] = [
  {
    slug: "primeras-notas",
    nombre: {
      es: "Tus primeras notas",
      en: "Your First Notes",
      pt: "Suas Primeiras Notas",
    },
    lecciones: [
      {
        slug: "leccion-sol",
        tipo: "nota",
        contenidoSlug: "sol",
        objetivo: {
          es: "Tocar Sol con las tres llaves de la mano izquierda.",
          en: "Play G using the three left-hand keys.",
          pt: "Tocar Sol com as três chaves da mão esquerda.",
        },
        minutos: 5,
        nivel: "principiante",
      },
      {
        slug: "leccion-la",
        tipo: "nota",
        contenidoSlug: "la",
        objetivo: {
          es: "Tocar La levantando el anular izquierdo.",
          en: "Play A by lifting the left ring finger.",
          pt: "Tocar Lá levantando o anular esquerdo.",
        },
        minutos: 5,
        nivel: "principiante",
      },
      {
        slug: "leccion-si",
        tipo: "nota",
        contenidoSlug: "si",
        objetivo: {
          es: "Tocar Si usando solo el índice izquierdo.",
          en: "Play B using only the left index finger.",
          pt: "Tocar Si usando apenas o indicador esquerdo.",
        },
        minutos: 5,
        nivel: "principiante",
      },
      {
        slug: "leccion-vuela-alto",
        tipo: "cancion",
        contenidoSlug: "vuela-alto",
        objetivo: {
          es: "Tocar tu primera canción completa con Sol, La y Si.",
          en: "Play your first complete song using G, A and B.",
          pt: "Tocar sua primeira música completa com Sol, Lá e Si.",
        },
        minutos: 8,
        nivel: "principiante",
      },
    ],
  },
  {
    slug: "registro-grave-ampliado",
    nombre: {
      es: "Registro grave ampliado",
      en: "Extended Low Register",
      pt: "Registro Grave Ampliado",
    },
    lecciones: [
      {
        slug: "leccion-fa",
        tipo: "nota",
        contenidoSlug: "fa",
        objetivo: {
          es: "Sumar el índice derecho para tocar Fa.",
          en: "Add the right index finger to play F.",
          pt: "Somar o indicador direito para tocar Fá.",
        },
        minutos: 5,
        nivel: "principiante",
      },
      {
        slug: "leccion-mi",
        tipo: "nota",
        contenidoSlug: "mi",
        objetivo: {
          es: "Tocar Mi levantando el anular derecho.",
          en: "Play E by lifting the right ring finger.",
          pt: "Tocar Mi levantando o anular direito.",
        },
        minutos: 5,
        nivel: "principiante",
      },
      {
        slug: "leccion-re",
        tipo: "nota",
        contenidoSlug: "re",
        objetivo: {
          es: "Tocar Re con las seis llaves principales cerradas.",
          en: "Play D with all six main keys closed.",
          pt: "Tocar Ré com as seis chaves principais fechadas.",
        },
        minutos: 5,
        nivel: "principiante",
      },
      {
        slug: "leccion-do",
        tipo: "nota",
        contenidoSlug: "do",
        objetivo: {
          es: "Tocar Do grave deslizando el meñique derecho.",
          en: "Play low C by sliding the right pinky.",
          pt: "Tocar Dó grave deslizando o mindinho direito.",
        },
        minutos: 5,
        nivel: "intermedio",
      },
      {
        slug: "leccion-escalera-de-do",
        tipo: "cancion",
        contenidoSlug: "escalera-de-do",
        objetivo: {
          es: "Tocar una melodía completa usando Do-Re-Mi-Fa-Sol.",
          en: "Play a complete melody using C-D-E-F-G.",
          pt: "Tocar uma melodia completa usando Dó-Ré-Mi-Fá-Sol.",
        },
        minutos: 8,
        nivel: "intermedio",
      },
    ],
  },
  {
    slug: "primera-escala",
    nombre: {
      es: "Tu primera escala",
      en: "Your First Scale",
      pt: "Sua Primeira Escala",
    },
    lecciones: [
      {
        slug: "leccion-escala-mayor",
        tipo: "escala",
        contenidoSlug: "mayor",
        objetivo: {
          es: "Tocar la escala mayor completa, de Do a Do.",
          en: "Play the complete major scale, from C to C.",
          pt: "Tocar a escala maior completa, de Dó a Dó.",
        },
        minutos: 10,
        nivel: "principiante",
      },
    ],
  },
];

export function getUnidadBySlug(slug: string) {
  return UNITS.find((u) => u.slug === slug);
}

export function getLeccionBySlug(slug: string) {
  for (const unidad of UNITS) {
    const leccion = unidad.lecciones.find((l) => l.slug === slug);
    if (leccion) return { unidad, leccion };
  }
  return null;
}

export function getAllLecciones() {
  return UNITS.flatMap((u) => u.lecciones.map((l) => ({ unidad: u, leccion: l })));
}
