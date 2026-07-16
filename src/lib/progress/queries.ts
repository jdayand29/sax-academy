import { createClient } from "@/lib/supabase/server";
import { calcularRacha, type PracticeEvent, type StreakResult } from "./streak";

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
