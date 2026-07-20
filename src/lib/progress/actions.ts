"use server";

import {
  obtenerProgreso,
  obtenerPlanDelDia,
  obtenerMapaDeAprendizaje,
  obtenerPreferencias,
} from "./queries";
import { ensureSession } from "@/lib/supabase/server";
import type { AppLocale } from "@/i18n/routing";

/**
 * Server Actions de solo lectura — se llaman directamente desde Client
 * Components (Home, Aprender, Mi práctica de hoy) porque necesitan la zona
 * horaria detectada en el navegador, que el servidor no puede inferir.
 */
export async function obtenerEstadoInicioAction(zonaHoraria: string, locale: AppLocale) {
  const [progreso, plan, mapa] = await Promise.all([
    obtenerProgreso(zonaHoraria),
    obtenerPlanDelDia(locale),
    obtenerMapaDeAprendizaje(),
  ]);
  const unidadesCompletadas = mapa?.filter((u) => u.estado === "completada").length ?? 0;
  const totalUnidades = mapa?.length ?? 0;
  return { progreso, plan, unidadesCompletadas, totalUnidades };
}

export async function obtenerMapaAction() {
  return obtenerMapaDeAprendizaje();
}

export async function obtenerPlanDelDiaAction(locale: AppLocale) {
  return obtenerPlanDelDia(locale);
}

export async function obtenerPreferenciasAction() {
  return obtenerPreferencias();
}

/** AUTH-002 finalmente conectado: se invoca desde Onboarding. */
export async function crearSesionAnonimaAction() {
  const user = await ensureSession();
  return { userId: user?.id ?? null };
}
