import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Metronome } from "@/components/metronome";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metronomoPage" });
  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

export default async function MetronomoPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("metronomoPage");

  return (
    <div className="section-py">
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} align="center" />

        <RevealSection className="mt-14">
          <Metronome />
        </RevealSection>
      </div>
    </div>
  );
}
