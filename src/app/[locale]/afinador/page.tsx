import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Tuner } from "@/components/tuner";
import { RevealSection } from "@/components/reveal-section";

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
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-sm font-medium text-accent">{t("eyebrow")}</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted">{t("subtitle")}</p>
        </div>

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
