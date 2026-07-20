"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Flame, Star, Timer } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { obtenerEstadoInicioAction } from "@/lib/progress/actions";
import { ProgressBar } from "@/components/progress-bar";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface EstadoListo {
  xp: number;
  rachaActual: number;
  rachaMasLarga: number;
  totalMinutos: number;
  unidadesCompletadas: number;
  totalUnidades: number;
}

type Estado = { tipo: "cargando" } | { tipo: "visitante" } | ({ tipo: "listo" } & EstadoListo);

/** Reemplaza al viejo dashboard basado en localStorage (progress-store.ts,
 * ya eliminado): ahora lee el progreso real de Postgres a través de
 * obtenerEstadoInicioAction, igual que Home. Necesita la zona horaria del
 * navegador para calcular la racha (BE-006), así que corre en cliente. */
export function ProgresoContent() {
  const t = useTranslations("progresoPage");
  const locale = useLocale() as AppLocale;
  const [estado, setEstado] = useState<Estado>({ tipo: "cargando" });

  useEffect(() => {
    let cancelado = false;
    const zonaHoraria = Intl.DateTimeFormat().resolvedOptions().timeZone;

    obtenerEstadoInicioAction(zonaHoraria, locale)
      .then(({ progreso, unidadesCompletadas, totalUnidades }) => {
        if (cancelado) return;
        if (!progreso) {
          setEstado({ tipo: "visitante" });
          return;
        }
        setEstado({
          tipo: "listo",
          xp: progreso.xp,
          rachaActual: progreso.racha.rachaActual,
          rachaMasLarga: progreso.racha.rachaMasLarga,
          totalMinutos: progreso.totalMinutos,
          unidadesCompletadas,
          totalUnidades,
        });
      })
      .catch(() => {
        if (!cancelado) setEstado({ tipo: "visitante" });
      });

    return () => {
      cancelado = true;
    };
  }, [locale]);

  if (estado.tipo === "cargando") {
    return (
      <div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-10 w-10 rounded-xl" />
              <Skeleton className="mt-4 h-8 w-16" />
              <Skeleton className="mt-2 h-4 w-24" />
            </Card>
          ))}
        </div>
        <Card className="mt-6">
          <Skeleton className="h-2 w-full max-w-xs rounded-full" />
        </Card>
      </div>
    );
  }

  if (estado.tipo === "visitante") {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="max-w-sm text-muted">{t("necesitaOnboardingDesc")}</p>
        <ButtonLink href="/onboarding" size="lg">
          {t("ctaOnboarding")}
        </ButtonLink>
      </div>
    );
  }

  const stats = [
    { icon: Star, label: t("xp"), value: estado.xp },
    { icon: Flame, label: t("rachaActual"), value: estado.rachaActual },
    { icon: Flame, label: t("rachaMasLarga"), value: estado.rachaMasLarga },
    { icon: Timer, label: t("minutosPracticados"), value: estado.totalMinutos },
  ];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, value }) => (
          <Card key={label}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brass-500/10 text-accent">
              <Icon size={18} />
            </div>
            <p className="mt-4 text-3xl font-semibold tabular-nums">{value}</p>
            <p className="text-sm text-muted">{label}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <ProgressBar
          completadas={estado.unidadesCompletadas}
          total={estado.totalUnidades}
          label={t("unidadesProgreso", {
            completadas: estado.unidadesCompletadas,
            total: estado.totalUnidades,
          })}
        />
      </Card>

      <div className="mt-8 flex justify-center">
        <ButtonLink href="/aprender/practica" size="lg">
          {t("ctaPractica")}
        </ButtonLink>
      </div>
    </div>
  );
}
