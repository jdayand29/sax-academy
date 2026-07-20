import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PerfilContent } from "@/components/perfil-content";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "perfilPage" });
  return { title: t("title") };
}

export default async function PerfilPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("perfilPage");

  return (
    <div className="section-py">
      <div className="container-page max-w-xl">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} align="center" />

        <RevealSection className="mt-12">
          <PerfilContent />
        </RevealSection>
      </div>
    </div>
  );
}
