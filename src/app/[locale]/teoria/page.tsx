import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { VexStaff } from "@/components/vex-staff";
import { VexTieExample } from "@/components/vex-tie-example";
import { RevealSection } from "@/components/reveal-section";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "teoriaPage" });
  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

function TheoryCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 md:p-8">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      <div className="mt-6 overflow-x-auto">{children}</div>
    </div>
  );
}

export default async function TeoriaPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("teoriaPage");

  const INTERVALS = [
    { name: t("segundaMayor"), notes: "C4/q, D4/q", semitones: 2 },
    { name: t("terceraMayor"), notes: "C4/q, E4/q", semitones: 4 },
    { name: t("quintaJusta"), notes: "C4/q, G4/q", semitones: 7 },
    { name: t("octava"), notes: "C4/q, C5/q", semitones: 12 },
  ];

  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-accent">{t("eyebrow")}</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted">{t("subtitle")}</p>
        </div>

        <RevealSection className="mt-14 grid gap-6 md:grid-cols-2">
          <TheoryCard title={t("pentagramaTitle")} description={t("pentagramaDesc")}>
            <VexStaff notes="C4/q, E4/q, G4/q, C5/q" time="4/4" />
          </TheoryCard>

          <TheoryCard title={t("compasesTitle")} description={t("compasesDesc")}>
            <div className="grid grid-cols-2 gap-2">
              <VexStaff notes="C4/q, D4/q" time="2/4" width={200} height={130} />
              <VexStaff notes="C4/q, D4/q, E4/q" time="3/4" width={200} height={130} />
              <VexStaff notes="C4/q, D4/q, E4/q, F4/q" time="4/4" width={200} height={130} />
              <VexStaff
                notes="C4/8, D4/8, E4/8, F4/8, G4/8, A4/8"
                time="6/8"
                width={200}
                height={130}
              />
            </div>
          </TheoryCard>

          <TheoryCard title={t("silenciosTitle")} description={t("silenciosDesc")}>
            <div className="grid grid-cols-2 gap-2">
              <VexStaff notes="B4/1/r" time="4/4" width={200} height={130} />
              <VexStaff notes="B4/h/r, C4/h" time="4/4" width={200} height={130} />
              <VexStaff
                notes="C4/q, B4/q/r, D4/q, B4/q/r"
                time="4/4"
                width={200}
                height={130}
              />
              <VexStaff
                notes="C4/8, B4/8/r, D4/8, B4/8/r, E4/8, B4/8/r, F4/8, B4/8/r"
                time="4/4"
                width={200}
                height={130}
              />
            </div>
          </TheoryCard>

          <TheoryCard title={t("alteracionesTitle")} description={t("alteracionesDesc")}>
            <VexStaff notes="C4/q, C#4/q, D4/q, Db4/q" time="4/4" />
          </TheoryCard>

          <TheoryCard title={t("ligadurasTitle")} description={t("ligadurasDesc")}>
            <VexTieExample />
          </TheoryCard>

          <TheoryCard title={t("intervalosTitle")} description={t("intervalosDesc")}>
            <div className="grid grid-cols-2 gap-4">
              {INTERVALS.map((interval) => (
                <div key={interval.name}>
                  <VexStaff notes={interval.notes} time="2/4" width={200} height={130} />
                  <p className="mt-1 text-center text-xs text-muted">
                    {interval.name} · {t("semitonos", { count: interval.semitones })}
                  </p>
                </div>
              ))}
            </div>
          </TheoryCard>
        </RevealSection>
      </div>
    </div>
  );
}
