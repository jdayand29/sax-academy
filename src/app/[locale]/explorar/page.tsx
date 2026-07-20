import type { Metadata } from "next";
import { BookOpen, Layers3, ListMusic, Music, Music4 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";
import { CardLink } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "explorarPage" });
  return { title: t("title"), description: t("subtitle") };
}

const ITEMS = [
  { href: "/notas", icon: Music, labelKey: "notas", subKey: "notasPageSub" },
  { href: "/escalas", icon: ListMusic, labelKey: "escalas", subKey: "escalasPageSub" },
  { href: "/acordes", icon: Layers3, labelKey: "acordes", subKey: "acordesPageSub" },
  { href: "/teoria", icon: BookOpen, labelKey: "teoria", subKey: "teoriaSub" },
  { href: "/canciones", icon: Music4, labelKey: "canciones", subKey: "cancionesPageSub" },
] as const;

export default async function ExplorarPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("explorarPage");
  const tNav = await getTranslations("nav");
  const tSearch = await getTranslations("search");

  return (
    <div className="section-py">
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <RevealSection className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ href, icon: Icon, labelKey, subKey }) => (
            <CardLink key={href} href={href} className="flex flex-col gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brass-500/10 text-accent">
                <Icon size={20} />
              </span>
              <h3 className="text-lg font-semibold">{tNav(labelKey)}</h3>
              <p className="text-sm text-muted">
                {subKey === "cancionesPageSub" ? t("cancionesPageSub") : tSearch(subKey)}
              </p>
            </CardLink>
          ))}
        </RevealSection>
      </div>
    </div>
  );
}
