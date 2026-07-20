"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { obtenerPreferenciasAction } from "@/lib/progress/actions";
import { actualizarPreferencias } from "@/lib/progress/mutations";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const OPCIONES_MINUTOS = [5, 10, 15];

type Estado = { tipo: "cargando" } | { tipo: "visitante" } | { tipo: "listo"; metaDiariaMinutos: number };

/**
 * Perfil es deliberadamente simple en este MVP: sin cuentas con email
 * (ADR-004, sesión anónima con upgrade-in-place pendiente para una etapa
 * posterior), así que lo único genuinamente editable es la meta diaria —
 * lo demás sería un toggle que no hace nada, y eso no es honesto con el
 * manifiesto del producto.
 */
export function PerfilContent() {
  const t = useTranslations("perfilPage");
  const [estado, setEstado] = useState<Estado>({ tipo: "cargando" });

  useEffect(() => {
    let cancelado = false;
    obtenerPreferenciasAction()
      .then((prefs) => {
        if (cancelado) return;
        setEstado(
          prefs ? { tipo: "listo", metaDiariaMinutos: prefs.metaDiariaMinutos } : { tipo: "visitante" }
        );
      })
      .catch(() => {
        if (!cancelado) setEstado({ tipo: "visitante" });
      });
    return () => {
      cancelado = true;
    };
  }, []);

  const elegirMeta = (minutos: number) => {
    if (estado.tipo !== "listo") return;
    setEstado({ tipo: "listo", metaDiariaMinutos: minutos });
    void actualizarPreferencias({ metaDiariaMinutos: minutos });
  };

  if (estado.tipo === "cargando") {
    return (
      <div className="flex flex-col gap-6">
        <Card>
          <Skeleton className="h-5 w-32" />
          <Skeleton className="mt-3 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-3/4" />
        </Card>
        <Card>
          <Skeleton className="h-5 w-28" />
          <Skeleton className="mt-3 h-4 w-full" />
          <div className="mt-4 flex gap-3">
            <Skeleton className="h-10 w-20 rounded-full" />
            <Skeleton className="h-10 w-20 rounded-full" />
            <Skeleton className="h-10 w-20 rounded-full" />
          </div>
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

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <h2 className="font-semibold">{t("sesionTitulo")}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{t("sesionDesc")}</p>
      </Card>

      <Card>
        <h2 className="font-semibold">{t("metaTitulo")}</h2>
        <p className="mt-2 text-sm text-muted">{t("metaDesc")}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {OPCIONES_MINUTOS.map((minutos) => (
            <button
              key={minutos}
              type="button"
              onClick={() => elegirMeta(minutos)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
                estado.metaDiariaMinutos === minutos
                  ? "border-brass-500 bg-brass-500/15 text-accent"
                  : "border-border bg-surface hover:border-brass-400"
              )}
            >
              {t("minutosPorDia", { count: minutos })}
            </button>
          ))}
        </div>
      </Card>

      <ButtonLink href="/progreso" variant="secondary" className="self-center">
        {t("verProgreso")}
      </ButtonLink>
    </div>
  );
}
