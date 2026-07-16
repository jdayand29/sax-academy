import type { Transition, Variants } from "framer-motion";

/**
 * Fuente única del easing "premium" que antes estaba repetido como literal
 * `[0.16, 1, 0.3, 1]` en hero-section, site-header, note-card, reveal-section
 * y search-palette. Cambiar la sensación de movimiento de toda la app ahora
 * es un cambio en un solo lugar.
 */
export const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  fast: 0.18,
  base: 0.3,
  slow: 0.5,
  slower: 0.7,
} as const;

/** Toggle/press inmediato (llaves de digitación, botones de estado). */
export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 20,
};

/** Valor continuo que se re-posiciona (aguja del afinador, sliders). */
export const SPRING_FLUID: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 20,
};

/** Entrada estándar al hacer scroll: usada por RevealSection y por defecto
 * en cualquier bloque de contenido nuevo. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slower, ease: EASE_PREMIUM },
  },
};

/** Igual que fadeUp pero con desplazamiento y duración menores, pensada
 * para elementos pequeños en grilla (tarjetas de nota/escala/acorde). */
export const fadeUpCard: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_PREMIUM },
  },
};

/** Aparición simple sin desplazamiento (overlays, estados de carga). */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.base, ease: EASE_PREMIUM } },
};

/** Modal/popover que entra con una leve escala + desplazamiento vertical
 * (paleta de búsqueda y futuros diálogos). */
export const modalPop: Variants = {
  hidden: { opacity: 0, y: -12, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.fast, ease: EASE_PREMIUM },
  },
  exit: { opacity: 0, y: -12, scale: 0.98, transition: { duration: DURATION.fast, ease: EASE_PREMIUM } },
};

/** Retardo escalonado para grillas (tarjetas de nota, escala, acorde),
 * reiniciando el ciclo cada `max` elementos para que la última fila de una
 * grilla larga no tarde varios segundos en aparecer. */
export function staggerDelay(index: number, step = 0.05, max = 6) {
  return (index % max) * step;
}
