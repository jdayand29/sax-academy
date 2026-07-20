import type { Metadata } from "next";
import { Gauge, Timer } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";
import { CardLink } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "herramientasPage" });
  return { title: t("title"), description: t("subtitle") };
}

const ITEMS = [
  { href: "/afinador", icon: Gauge, labelKey: "afinador", subKey: "afinadorSub" },
  { href: "/metronomo", icon: Timer, labelKey: "metronomo", subKey: "metronomoSub" },
] as const;

export default async function HerramientasPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("herramientasPage");
  const tNav = await getTranslations("nav");
  const tSearch = await getTranslations("search");

  return (
    <div className="section-py">
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <RevealSection className="mt-14 grid gap-5 sm:grid-cols-2">
          {ITEMS.map(({ href, icon: Icon, labelKey, subKey }) => (
            <CardLink key={href} href={href} padding="lg" className="flex flex-col gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brass-500/10 text-accent">
                <Icon size={20} />
              </span>
              <h3 className="text-lg font-semibold">{tNav(labelKey)}</h3>
              <p className="text-sm text-muted">{tSearch(subKey)}</p>
            </CardLink>
          ))}
        </RevealSection>
      </div>
    </div>
  );
}
