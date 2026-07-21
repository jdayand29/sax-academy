import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { obtenerPlanDelDia, obtenerMapaDeAprendizaje } from "@/lib/progress/queries";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PracticeStartButton } from "@/components/practice-start-button";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "practicaPage" });
  return { title: t("title") };
}

/**
 * Punto de entrada de "Mi práctica de hoy" (enlazado desde Home recurrente).
 * No necesita zona horaria — a diferencia de obtenerProgreso, el plan del
 * día solo depende de qué lecciones ya están completadas — así que se
 * renderiza enteramente en el servidor, sin round-trip de cliente.
 */
export default async function PracticaPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;
  const t = await getTranslations("practicaPage");

  const [plan, mapa] = await Promise.all([obtenerPlanDelDia(l), obtenerMapaDeAprendizaje()]);

  if (!mapa) {
    return (
      <EstadoVacio
        eyebrow={t("eyebrow")}
        titulo={t("necesitaOnboardingTitulo")}
        descripcion={t("necesitaOnboardingDesc")}
        ctaHref="/onboarding"
        ctaLabel={t("ctaOnboarding")}
      />
    );
  }

  if (plan.length === 0) {
    return (
      <EstadoVacio
        eyebrow={t("eyebrow")}
        titulo={t("completoTitulo")}
        descripcion={t("completoDesc")}
        ctaHref="/canciones"
        ctaLabel={t("ctaRepertorio")}
      />
    );
  }

  const minutosTotales = plan.reduce((acc, p) => acc + p.minutos, 0);

  return (
    <div className="section-py">
      <div className="container-page max-w-2xl">
        <PageHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle", { count: minutosTotales })}
          align="center"
        />

        <RevealSection className="mt-12 flex flex-col gap-3">
          {plan.map((item, i) => (
            <Card key={item.leccionSlug} padding="sm" className="flex items-center gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brass-500/10 text-sm font-semibold text-accent">
                {i + 1}
              </span>
              <p className="flex-1 font-medium">{item.objetivo}</p>
              <span className="flex shrink-0 items-center gap-1 text-xs text-muted">
                <Clock size={13} />
                {item.minutos} min
              </span>
            </Card>
          ))}
        </RevealSection>

        <div className="mt-10 flex justify-center">
          <PracticeStartButton href={`/aprender/${plan[0].leccionSlug}?sesion=1`} lecciones={plan.length}>
            {t("ctaComenzar")}
          </PracticeStartButton>
        </div>
      </div>
    </div>
  );
}

function EstadoVacio({
  eyebrow,
  titulo,
  descripcion,
  ctaHref,
  ctaLabel,
}: {
  eyebrow: string;
  titulo: string;
  descripcion: string;
  ctaHref: string;
  ctaLabel: string;
}) {
  return (
    <div className="section-py">
      <div className="container-page flex min-h-[50vh] flex-col items-center justify-center text-center">
        <PageHeader eyebrow={eyebrow} title={titulo} align="center" />
        <p className="mt-4 max-w-md text-muted">{descripcion}</p>
        <ButtonLink href={ctaHref} size="lg" className="mt-8">
          {ctaLabel}
        </ButtonLink>
      </div>
    </div>
  );
}
