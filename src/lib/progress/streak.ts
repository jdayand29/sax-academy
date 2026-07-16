/**
 * Cálculo de racha (ADR-005). Función pura y testeable: no toca la base de
 * datos, recibe los eventos ya leídos y devuelve el resultado.
 *
 * Cada evento guarda su propia zona horaria IANA vigente en el momento en
 * que ocurrió (no la actual del usuario) — el "día lógico" de cada evento
 * se calcula convirtiendo su timestamp UTC a ESA zona horaria, nunca
 * comparando fechas UTC crudas entre sí.
 */

export interface PracticeEvent {
  /** Timestamp del evento en UTC, formato ISO 8601. */
  completadoEnUtc: string;
  /** Zona horaria IANA vigente para el usuario en el momento del evento. */
  zonaHoraria: string;
}

export interface StreakResult {
  rachaActual: number;
  rachaMasLarga: number;
  /** Día lógico (YYYY-MM-DD) de la última práctica registrada, o null si no hay eventos. */
  ultimoDiaPractica: string | null;
}

const MS_POR_DIA = 86_400_000;

/** Convierte un timestamp UTC al día calendario (YYYY-MM-DD) en la zona horaria dada. */
function diaLogico(utcIso: string, zonaHoraria: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: zonaHoraria,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(utcIso));
}

/** Diferencia en días calendario entre dos fechas YYYY-MM-DD (b - a). */
function diferenciaEnDias(diaA: string, diaB: string): number {
  const a = Date.parse(`${diaA}T00:00:00Z`);
  const b = Date.parse(`${diaB}T00:00:00Z`);
  return Math.round((b - a) / MS_POR_DIA);
}

export function calcularRacha(
  eventos: PracticeEvent[],
  zonaHorariaActual: string,
  ahoraUtc: string = new Date().toISOString()
): StreakResult {
  if (eventos.length === 0) {
    return { rachaActual: 0, rachaMasLarga: 0, ultimoDiaPractica: null };
  }

  const dias = Array.from(
    new Set(eventos.map((e) => diaLogico(e.completadoEnUtc, e.zonaHoraria)))
  ).sort();

  let rachaMasLarga = 1;
  let rachaEnCurso = 1;
  for (let i = 1; i < dias.length; i++) {
    rachaEnCurso = diferenciaEnDias(dias[i - 1], dias[i]) === 1 ? rachaEnCurso + 1 : 1;
    rachaMasLarga = Math.max(rachaMasLarga, rachaEnCurso);
  }

  const ultimoDiaPractica = dias[dias.length - 1];
  const hoy = diaLogico(ahoraUtc, zonaHorariaActual);
  const distanciaAHoy = diferenciaEnDias(ultimoDiaPractica, hoy);

  // La racha sigue viva si la última práctica fue hoy o ayer; si fue antes, se rompió.
  const rachaActual = distanciaAHoy <= 1 ? rachaEnCurso : 0;

  return { rachaActual, rachaMasLarga, ultimoDiaPractica };
}
