import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProgressDashboard } from "@/components/progress-dashboard";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";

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
    <div className="section-py">
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} align="center" />

        <RevealSection className="mt-14">
          <ProgressDashboard />
        </RevealSection>
      </div>
    </div>
  );
}
