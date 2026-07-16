import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Tuner } from "@/components/tuner";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "afinadorPage" });
  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

export default async function AfinadorPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("afinadorPage");

  return (
    <div className="section-py">
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} align="center" />

        <RevealSection className="mt-14">
          <Tuner />
        </RevealSection>

        <RevealSection className="mx-auto mt-14 max-w-xl text-center text-sm text-muted">
          <p>{t("privacyNote")}</p>
        </RevealSection>
      </div>
    </div>
  );
}
