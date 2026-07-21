"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import { Check } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import type { LeccionTipo } from "@/content/lesson-types";
import { completarLeccion, registrarSesion } from "@/lib/progress/mutations";
import { obtenerPlanDelDiaAction } from "@/lib/progress/actions";
import { Celebration, type CelebrationType } from "@/components/ui/celebration";
import { track } from "@/lib/analytics";

const SESSION_KEY = "sax-academy-sesion";

type Estado = "idle" | "guardando" | "error" | "celebrando-contenido" | "celebrando-unidad";

/**
 * Encadena lecciones cuando se llega acá desde "Mi práctica de hoy"
 * (?sesion=1 en la URL): al completar, busca la siguiente lección
 * pendiente y navega directo, sin volver a un menú entre una y otra. La
 * sesión acumulada (qué lecciones y desde cuándo) vive en sessionStorage
 * — es estado de UI efímero, no progreso real (eso ya quedó en Postgres
 * en cuanto se llama completarLeccion).
 */
export function LeccionCompletarButton({
  leccionSlug,
  tipo,
  nombreContenido,
}: {
  leccionSlug: string;
  tipo: LeccionTipo;
  nombreContenido: string;
}) {
  const t = useTranslations("leccion");
  const router = useRouter();
  const locale = useLocale() as AppLocale;
  const searchParams = useSearchParams();
  const enSesion = searchParams.get("sesion") === "1";

  const [estado, setEstado] = useState<Estado>("idle");
  const [esCierreDeUnidad, setEsCierreDeUnidad] = useState(false);

  const completar = async () => {
    setEstado("guardando");
    const zonaHoraria = Intl.DateTimeFormat().resolvedOptions().timeZone;
    try {
      const resultado = await completarLeccion(leccionSlug, zonaHoraria);
      track("lesson_completed", { tipo, slug: leccionSlug, esCierreDeUnidad: resultado.esCierreDeUnidad });
      if (enSesion) {
        const raw = sessionStorage.getItem(SESSION_KEY);
        const sesion = raw
          ? JSON.parse(raw)
          : { iniciadaEn: new Date().toISOString(), lecciones: [] as string[] };
        sesion.lecciones.push(leccionSlug);
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(sesion));
      }
      setEsCierreDeUnidad(resultado.esCierreDeUnidad);
      setEstado("celebrando-contenido");
    } catch {
      setEstado("error");
    }
  };

  const trasCelebrarContenido = () => {
    if (esCierreDeUnidad) {
      setEstado("celebrando-unidad");
      return;
    }
    void irASiguiente();
  };

  const irASiguiente = async () => {
    if (!enSesion) {
      router.push("/aprender");
      return;
    }

    const plan = await obtenerPlanDelDiaAction(locale);
    if (plan.length > 0) {
      router.push(`/aprender/${plan[0].leccionSlug}?sesion=1`);
      return;
    }

    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw) {
      const sesion = JSON.parse(raw) as { iniciadaEn: string; lecciones: string[] };
      const zonaHoraria = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const duracionMinutos = Math.max(
        1,
        Math.round((Date.now() - new Date(sesion.iniciadaEn).getTime()) / 60000)
      );
      await registrarSesion({
        iniciadaEn: sesion.iniciadaEn,
        duracionMinutos,
        leccionesTocadas: sesion.lecciones,
        zonaHoraria,
      });
      track("practice_completed", { duracionMinutos, lecciones: sesion.lecciones.length });
      sessionStorage.removeItem(SESSION_KEY);
    }
    router.push("/");
  };

  const celebrationType: CelebrationType =
    tipo === "cancion" ? "cancion" : tipo === "escala" ? "escala" : "nota";

  return (
    <>
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={completar}
          disabled={estado === "guardando"}
          className="flex h-12 items-center gap-2 rounded-full bg-brass-500 px-6 text-sm font-medium text-[#14120f] transition-colors hover:bg-brass-400 disabled:opacity-70"
        >
          <Check size={16} />
          {estado === "error" ? t("reintentar") : t("listoLaToque")}
        </button>
        {estado === "error" && <p className="text-sm text-danger">{t("errorGuardar")}</p>}
      </div>

      {estado === "celebrando-contenido" && (
        <Celebration
          type={celebrationType}
          message={t(`celebracion.${celebrationType}`, { nombre: nombreContenido })}
          onDismiss={trasCelebrarContenido}
        />
      )}
      {estado === "celebrando-unidad" && (
        <Celebration type="unidad" message={t("celebracion.unidad")} onDismiss={() => void irASiguiente()} />
      )}
    </>
  );
}
