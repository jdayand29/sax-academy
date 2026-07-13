import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProgressDashboard } from "@/components/progress-dashboard";
import { RevealSection } from "@/components/reveal-section";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "progresoPage" });
  return { title: t("title") };
}

export default async function ProgresoPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("progresoPage");

  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-sm font-medium text-accent">{t("eyebrow")}</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            {t("title")}
          </h1>
        </div>

        <RevealSection className="mt-14">
          <ProgressDashboard />
        </RevealSection>
      </div>
    </div>
  );
}
