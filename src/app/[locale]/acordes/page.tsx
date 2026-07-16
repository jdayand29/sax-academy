import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChordGrid } from "@/components/chord-card";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";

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
    <div className="section-py">
      <div className="container-page">
        <PageHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={<span dangerouslySetInnerHTML={{ __html: t.raw("intro") }} />}
        />

        <RevealSection className="mt-14">
          <Card padding="lg">
            <h2 className="font-semibold">{t("howBuiltTitle")}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {t("howBuiltDesc")}
            </p>
          </Card>
        </RevealSection>

        <RevealSection className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">{t("typesTitle")}</h2>
          <p className="mt-2 max-w-2xl text-muted">{t("typesDesc")}</p>
          <div className="mt-8">
            <ChordGrid />
          </div>
        </RevealSection>

        <RevealSection className="mt-16">
          <Card padding="lg">
            <h2 className="font-semibold">{t("applicationTitle")}</h2>
            <p
              className="mt-2 max-w-2xl text-sm leading-relaxed text-muted"
              dangerouslySetInnerHTML={{ __html: t.raw("applicationDesc") }}
            />
          </Card>
        </RevealSection>
      </div>
    </div>
  );
}
