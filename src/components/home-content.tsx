"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { Flame } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { HomeHeroDemo } from "@/components/home-hero-demo";
import { ProgressBar } from "@/components/progress-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { obtenerEstadoInicioAction } from "@/lib/progress/actions";
import type { AppLocale } from "@/i18n/routing";
import { EASE_PREMIUM } from "@/lib/motion";
import { track } from "@/lib/analytics";

interface EstadoRecurrente {
  xp: number;
  rachaActual: number;
  plan: { objetivo: string; minutos: number }[];
  unidadesCompletadas: number;
  totalUnidades: number;
}

type Estado =
  | { tipo: "cargando" }
  | { tipo: "visitante" }
  | { tipo: "error" }
  | ({ tipo: "recurrente" } & EstadoRecurrente);

export function HomeContent() {
  const t = useTranslations("home");
  const locale = useLocale() as AppLocale;
  const [estado, setEstado] = useState<Estado>({ tipo: "cargando" });

  useEffect(() => {
    track("home_opened");
  }, []);

  useEffect(() => {
    let cancelado = false;
    const zonaHoraria = Intl.DateTimeFormat().resolvedOptions().timeZone;

    obtenerEstadoInicioAction(zonaHoraria, locale)
      .then(({ progreso, plan, unidadesCompletadas, totalUnidades }) => {
        if (cancelado) return;
        if (!progreso) {
          setEstado({ tipo: "visitante" });
          return;
        }
        setEstado({
          tipo: "recurrente",
          xp: progreso.xp,
          rachaActual: progreso.racha.rachaActual,
          plan: plan.map((p) => ({ objetivo: p.objetivo, minutos: p.minutos })),
          unidadesCompletadas,
          totalUnidades,
        });
      })
      .catch(() => {
        if (!cancelado) setEstado({ tipo: "error" });
      });

    return () => {
      cancelado = true;
    };
  }, [locale]);

  if (estado.tipo === "cargando") {
    return (
      <section className="flex min-h-[70vh] items-center justify-center">
        <div className="flex w-full max-w-xs flex-col items-center gap-6">
          <Skeleton className="h-6 w-40 rounded-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-12 w-40 rounded-full" />
          <Skeleton className="h-2 w-full rounded-full" />
        </div>
      </section>
    );
  }

  if (estado.tipo === "error") {
    return (
      <section className="flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="max-w-sm text-muted">{t("errorDesc")}</p>
          <ButtonLink href="/aprender" size="lg">
            {t("ctaComenzar")}
          </ButtonLink>
        </div>
      </section>
    );
  }

  if (estado.tipo === "recurrente") {
    return <HomeRecurrente estado={estado} />;
  }

  return <HomeVisitante />;
}

function HomeVisitante() {
  const t = useTranslations("home");

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0a0908] py-20">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#161310] via-[#0d0b09] to-[#0a0908]" />
        <motion.div
          aria-hidden
          animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full bg-brass-500/25 blur-[120px]"
        />
        <motion.div
          aria-hidden
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-brass-700/20 blur-[100px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908]/40 via-[#0a0908]/60 to-[#0a0908]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(219,166,72,0.18),transparent_60%)]" />
      </div>

      <div className="container-page relative z-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-block rounded-full border border-brass-500/40 bg-brass-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-brass-400"
        >
          {t("badge")}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_PREMIUM }}
          className="mx-auto max-w-4xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {t("title")}{" "}
          <span className="bg-gradient-to-r from-brass-300 via-brass-400 to-brass-500 bg-clip-text text-transparent">
            {t("titleHighlight")}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE_PREMIUM }}
          className="mx-auto mt-6 max-w-xl text-lg text-white/70"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE_PREMIUM }}
          className="mt-8"
        >
          <HomeHeroDemo />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: EASE_PREMIUM }}
          className="mt-8"
        >
          <ButtonLink href="/onboarding" size="lg" variant="primary">
            {t("ctaComenzar")}
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}

function HomeRecurrente({ estado }: { estado: EstadoRecurrente }) {
  const t = useTranslations("home");
  const completo = estado.plan.length === 0;

  const resumen = !completo
    ? estado.plan.length === 1
      ? t("hoyResumenUno", { objetivo: estado.plan[0].objetivo })
      : t("hoyResumenVarios", {
          objetivo: estado.plan[0].objetivo,
          count: estado.plan.length - 1,
        })
    : null;

  const minutosTotales = estado.plan.reduce((acc, p) => acc + p.minutos, 0);

  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
      <SaxSiluetaFondo />

      <div className="container-page relative z-10 flex flex-col items-center gap-6 text-center">
        <div className="flex items-center gap-2 text-sm text-muted">
          <span>{t("saludo")}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brass-500/10 px-3 py-1 text-accent">
            <Flame size={14} />
            {t("racha", { count: estado.rachaActual })}
          </span>
        </div>

        {completo ? (
          <>
            <h1 className="max-w-lg text-3xl font-semibold tracking-tight md:text-4xl">
              {t("contenidoCompletadoTitulo")}
            </h1>
            <p className="max-w-md text-muted">{t("contenidoCompletadoDesc")}</p>
            <ButtonLink href="/canciones" size="lg">
              {t("ctaExplorarRepertorio")}
            </ButtonLink>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {resumen} · {t("minutos", { count: minutosTotales })}
            </h1>
            <ButtonLink href="/aprender/practica" size="lg">
              {t("ctaPractica")}
            </ButtonLink>
          </>
        )}

        <ProgressBar
          completadas={estado.unidadesCompletadas}
          total={estado.totalUnidades}
          label={t("unidadesProgreso", {
            completadas: estado.unidadesCompletadas,
            total: estado.totalUnidades,
          })}
        />
      </div>
    </section>
  );
}

/** Silueta muy sutil del mismo saxofón del hero — mejora encontrada en la
 * revisión: el estado recurrente no tenía ninguna presencia del instrumento
 * ni ningún movimiento, se sentía estático comparado con el resto de la app. */
function SaxSiluetaFondo() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-0 top-1/2 h-[70vh] -translate-y-1/2 opacity-[0.04] dark:opacity-[0.06]"
    >
      <svg viewBox="0 0 100 100" className="h-full w-auto overflow-visible">
        <path
          d="M 46 4 L 42 10 L 40 60 Q 40 80 55 88 Q 68 94 66 82 Q 64 72 52 70 L 44 62 L 46 4 Z"
          className="fill-foreground"
        />
        <motion.circle
          cx={30}
          cy={40}
          r={3.6}
          className="fill-brass-500"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
