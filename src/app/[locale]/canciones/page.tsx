import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { SONGS } from "@/content/songs-data";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";
import { CardLink } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cancionesPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function CancionesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;
  const t = await getTranslations("cancionesPage");
  const tDiff = await getTranslations("difficulty");

  return (
    <div className="section-py">
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <RevealSection className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SONGS.map((cancion) => (
            <CardLink key={cancion.slug} href={`/canciones/${cancion.slug}`} className="flex flex-col">
              <span className="text-xs font-medium uppercase tracking-wide text-accent">
                {tDiff(cancion.dificultad)}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{cancion.titulo[l] ?? cancion.titulo.es}</h3>
              <p className="mt-2 text-sm text-muted">
                {t("notasRequeridas", { count: cancion.notasRequisito.length })}
              </p>
              <span className="mt-4 text-sm text-accent opacity-0 transition-opacity group-hover:opacity-100">
                {t("verCancion")}
              </span>
            </CardLink>
          ))}
        </RevealSection>
      </div>
    </div>
  );
}
