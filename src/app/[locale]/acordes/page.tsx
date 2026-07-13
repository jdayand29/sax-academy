import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChordGrid } from "@/components/chord-card";
import { RevealSection } from "@/components/reveal-section";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "chordsPage" });
  return {
    title: t("title"),
    description: t("howBuiltDesc"),
  };
}

export default async function AcordesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chordsPage");

  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-accent">{t("eyebrow")}</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            {t("title")}
          </h1>
          <p
            className="mt-4 text-lg text-muted"
            dangerouslySetInnerHTML={{ __html: t.raw("intro") }}
          />
        </div>

        <RevealSection className="mt-14 rounded-2xl border border-border bg-surface p-6 md:p-8">
          <h2 className="font-semibold">{t("howBuiltTitle")}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {t("howBuiltDesc")}
          </p>
        </RevealSection>

        <RevealSection className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">{t("typesTitle")}</h2>
          <p className="mt-2 max-w-2xl text-muted">{t("typesDesc")}</p>
          <div className="mt-8">
            <ChordGrid />
          </div>
        </RevealSection>

        <RevealSection className="mt-16 rounded-2xl border border-border bg-surface p-6 md:p-8">
          <h2 className="font-semibold">{t("applicationTitle")}</h2>
          <p
            className="mt-2 max-w-2xl text-sm leading-relaxed text-muted"
            dangerouslySetInnerHTML={{ __html: t.raw("applicationDesc") }}
          />
        </RevealSection>
      </div>
    </div>
  );
}
