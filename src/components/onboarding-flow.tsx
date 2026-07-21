"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { crearSesionAnonimaAction, obtenerPlanDelDiaAction } from "@/lib/progress/actions";
import { actualizarPreferencias } from "@/lib/progress/mutations";
import { EASE_PREMIUM } from "@/lib/motion";
import { track } from "@/lib/analytics";

const OPCIONES_MINUTOS = [5, 10, 15];

/**
 * Una sola pregunta, con efecto real (fija la meta diaria en Preferencias)
 * — se descartó a propósito la pregunta de "¿ya tocás algo?" del diseño
 * original porque todavía no cambia nada en el contenido; preguntar algo
 * sin consecuencia real no es honesto con el manifiesto. Al elegir, crea
 * la sesión anónima (AUTH-002, ADR-004) y va directo a la primera lección
 * — nunca pasa por Home.
 */
export function OnboardingFlow() {
  const t = useTranslations("onboarding");
  const router = useRouter();
  const locale = useLocale() as AppLocale;
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    track("onboarding_started");
  }, []);

  const elegir = async (minutos: number) => {
    if (enviando) return;
    setEnviando(true);
    setError(false);
    try {
      await crearSesionAnonimaAction();
      await actualizarPreferencias({ metaDiariaMinutos: minutos });
      track("onboarding_completed", { minutos });
      const plan = await obtenerPlanDelDiaAction(locale);
      const primera = plan[0];
      router.push(primera ? `/aprender/${primera.leccionSlug}` : "/aprender");
    } catch {
      setEnviando(false);
      setError(true);
    }
  };

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_PREMIUM }}
      >
        <span className="text-sm font-medium text-accent">{t("eyebrow")}</span>
        <h1 className="mt-3 max-w-md text-3xl font-semibold tracking-tight md:text-4xl">
          {t("pregunta")}
        </h1>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {OPCIONES_MINUTOS.map((minutos) => (
            <button
              key={minutos}
              type="button"
              onClick={() => elegir(minutos)}
              disabled={enviando}
              className="rounded-panel border border-border bg-surface px-8 py-6 text-lg font-semibold tabular-nums transition-all hover:-translate-y-1 hover:border-brass-400 disabled:opacity-60"
            >
              {t("minutosPorDia", { count: minutos })}
            </button>
          ))}
        </div>

        {error && <p className="mt-6 text-sm text-danger">{t("error")}</p>}
      </motion.div>
    </div>
  );
}
