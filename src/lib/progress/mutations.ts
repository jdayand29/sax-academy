"use server";

import { createClient } from "@/lib/supabase/server";
import { getLeccionBySlug } from "@/content/units-data";

const XP_LECCION = 10;
const XP_CANCION = 20;

/** Código de error de Postgres para violación de restricción unique. */
const UNIQUE_VIOLATION = "23505";

/**
 * BE-001: registra una lección completada. Idempotente — si ya estaba
 * completada (unique(usuario_id, leccion_id), ver migración 0004), no
 * falla, simplemente no otorga XP de nuevo.
 *
 * Si la lección es el cierre de su unidad (siempre la última de la lista,
 * por diseño de contenido), también marca la unidad y, si es una canción,
 * la canción como completadas.
 */
export async function completarLeccion(leccionSlug: string, zonaHoraria: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("No hay sesión activa");

  const encontrado = getLeccionBySlug(leccionSlug);
  if (!encontrado) throw new Error(`Lección desconocida: ${leccionSlug}`);
  const { unidad, leccion } = encontrado;

  const xpOtorgado = leccion.tipo === "cancion" ? XP_CANCION : XP_LECCION;

  const { error: leccionError } = await supabase.from("leccion_completada").insert({
    usuario_id: user.id,
    leccion_id: leccion.slug,
    xp_otorgado: xpOtorgado,
    zona_horaria: zonaHoraria,
  });
  if (leccionError && leccionError.code !== UNIQUE_VIOLATION) throw leccionError;

  const esCierreDeUnidad = unidad.lecciones[unidad.lecciones.length - 1].slug === leccion.slug;
  if (esCierreDeUnidad) {
    const { error: unidadError } = await supabase.from("unidad_completada").insert({
      usuario_id: user.id,
      unidad_id: unidad.slug,
      zona_horaria: zonaHoraria,
    });
    if (unidadError && unidadError.code !== UNIQUE_VIOLATION) throw unidadError;
  }

  if (leccion.tipo === "cancion") {
    const { error: cancionError } = await supabase.from("cancion_completada").insert({
      usuario_id: user.id,
      cancion_id: leccion.contenidoSlug,
      zona_horaria: zonaHoraria,
    });
    if (cancionError && cancionError.code !== UNIQUE_VIOLATION) throw cancionError;
  }

  return { esCierreDeUnidad, tipo: leccion.tipo };
}

/** BE-002: registra una sesión completa de "Mi práctica de hoy". */
export async function registrarSesion(input: {
  iniciadaEn: string;
  duracionMinutos: number;
  leccionesTocadas: string[];
  zonaHoraria: string;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("No hay sesión activa");

  const { error } = await supabase.from("sesion_de_practica").insert({
    usuario_id: user.id,
    iniciada_en: input.iniciadaEn,
    duracion_minutos: input.duracionMinutos,
    lecciones_tocadas: input.leccionesTocadas,
    zona_horaria: input.zonaHoraria,
  });
  if (error) throw error;
}

/** BE-003: actualiza preferencias (upsert — primera vez inserta con defaults). */
export async function actualizarPreferencias(input: {
  metaDiariaMinutos?: number;
  tema?: "light" | "dark" | "system";
  sonidoMetronomo?: "click" | "beep" | "wood";
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("No hay sesión activa");

  const { error } = await supabase.from("preferencias").upsert(
    {
      usuario_id: user.id,
      ...(input.metaDiariaMinutos !== undefined && { meta_diaria_minutos: input.metaDiariaMinutos }),
      ...(input.tema !== undefined && { tema: input.tema }),
      ...(input.sonidoMetronomo !== undefined && { sonido_metronomo: input.sonidoMetronomo }),
    },
    { onConflict: "usuario_id" }
  );
  if (error) throw error;
}
