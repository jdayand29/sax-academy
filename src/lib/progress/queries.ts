import { createClient } from "@/lib/supabase/server";
import { calcularRacha, type PracticeEvent, type StreakResult } from "./streak";
import { UNITS } from "@/content/units-data";
import type { Unidad, LeccionTipo } from "@/content/lesson-types";
import type { AppLocale } from "@/i18n/routing";

export interface ProgresoResumen {
  xp: number;
  totalMinutos: number;
  racha: StreakResult;
}

/**
 * BE-004: progreso calculado on-the-fly (ADR-006) — no existe una tabla
 * "Progreso" agregada. Se agregan leccion_completada/sesion_de_practica por
 * usuario_id (ambas indexadas) en cada lectura.
 *
 * `zonaHorariaActual` se recibe como parámetro, no se infiere acá: este es
 * código de servidor y no tiene acceso al huso horario real del navegador
 * del usuario (Intl.DateTimeFormat().resolvedOptions().timeZone en el
 * servidor devolvería la zona horaria del servidor, no la del usuario).
 * Quien llame a esta función debe conseguir ese valor del lado del cliente
 * — todavía no hay una pantalla que lo haga (ver FE-001), así que no se
 * decide acá de dónde sale.
 */
export async function obtenerProgreso(
  zonaHorariaActual: string
): Promise<ProgresoResumen | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const [leccionesRes, sesionesRes] = await Promise.all([
    supabase
      .from("leccion_completada")
      .select("xp_otorgado, completado_en, zona_horaria")
      .eq("usuario_id", user.id),
    supabase
      .from("sesion_de_practica")
      .select("duracion_minutos")
      .eq("usuario_id", user.id),
  ]);

  if (leccionesRes.error) throw leccionesRes.error;
  if (sesionesRes.error) throw sesionesRes.error;

  const lecciones = leccionesRes.data ?? [];
  const sesiones = sesionesRes.data ?? [];

  const xp = lecciones.reduce((acc, l) => acc + l.xp_otorgado, 0);
  const totalMinutos = sesiones.reduce((acc, s) => acc + s.duracion_minutos, 0);

  const eventos: PracticeEvent[] = lecciones.map((l) => ({
    completadoEnUtc: l.completado_en,
    zonaHoraria: l.zona_horaria,
  }));

  const racha = calcularRacha(eventos, zonaHorariaActual);

  return { xp, totalMinutos, racha };
}

async function obtenerLeccionesCompletadas(): Promise<Set<string> | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("leccion_completada")
    .select("leccion_id")
    .eq("usuario_id", user.id);
  if (error) throw error;

  return new Set((data ?? []).map((row) => row.leccion_id));
}

export interface Preferencias {
  metaDiariaMinutos: number;
  tema: string;
  sonidoMetronomo: string;
}

/** BE-008: lee las preferencias guardadas — null si el usuario no tiene
 * sesión o todavía no las fijó nunca (actualizarPreferencias hace upsert la
 * primera vez, así que antes de eso no existe fila). */
export async function obtenerPreferencias(): Promise<Preferencias | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("preferencias")
    .select("meta_diaria_minutos, tema, sonido_metronomo")
    .eq("usuario_id", user.id)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;

  return {
    metaDiariaMinutos: data.meta_diaria_minutos,
    tema: data.tema,
    sonidoMetronomo: data.sonido_metronomo,
  };
}

export type UnidadEstado = "bloqueada" | "activa" | "completada";

export interface UnidadConEstado {
  unidad: Unidad;
  estado: UnidadEstado;
  leccionesCompletadas: Set<string>;
}

/**
 * BE-005: estado del mapa de Aprender. En este MVP el camino es
 * estrictamente lineal (sin ramificaciones todavía), así que alcanza con
 * 3 estados: la primera unidad con alguna lección pendiente es "activa",
 * las anteriores están "completada", las siguientes "bloqueada". El estado
 * "disponible" (definido en la arquitectura para unidades desbloqueadas
 * pero no recomendadas) no se usa todavía porque no hay ningún escenario
 * en el contenido actual que lo produzca — agregarlo ahora sería código
 * muerto.
 */
export async function obtenerMapaDeAprendizaje(): Promise<UnidadConEstado[] | null> {
  const completadas = await obtenerLeccionesCompletadas();
  if (!completadas) return null;

  let siguienteAsignada = false;
  return UNITS.map((unidad) => {
    const todasCompletas = unidad.lecciones.every((l) => completadas.has(l.slug));
    let estado: UnidadEstado;
    if (todasCompletas) {
      estado = "completada";
    } else if (!siguienteAsignada) {
      estado = "activa";
      siguienteAsignada = true;
    } else {
      estado = "bloqueada";
    }
    return { unidad, estado, leccionesCompletadas: completadas };
  });
}

export interface PlanDelDiaItem {
  leccionSlug: string;
  unidadSlug: string;
  tipo: LeccionTipo;
  objetivo: string;
  minutos: number;
  contenidoSlug: string;
}

const MAX_ITEMS_PLAN_DEL_DIA = 4;

/**
 * BE-007: versión simple del plan del día — todas las lecciones pendientes
 * de la unidad activa, hasta un tope razonable de una sesión. No es
 * repetición espaciada real (eso queda documentado como mejora futura,
 * no como algo resuelto acá).
 */
export async function obtenerPlanDelDia(locale: AppLocale): Promise<PlanDelDiaItem[]> {
  const completadas = await obtenerLeccionesCompletadas();
  if (!completadas) return [];

  const unidadActiva = UNITS.find((u) => u.lecciones.some((l) => !completadas.has(l.slug)));
  if (!unidadActiva) return [];

  const pendientes = unidadActiva.lecciones.filter((l) => !completadas.has(l.slug));

  return pendientes.slice(0, MAX_ITEMS_PLAN_DEL_DIA).map((leccion) => ({
    leccionSlug: leccion.slug,
    unidadSlug: unidadActiva.slug,
    tipo: leccion.tipo,
    objetivo: leccion.objetivo[locale] ?? leccion.objetivo.es,
    minutos: leccion.minutos,
    contenidoSlug: leccion.contenidoSlug,
  }));
}
