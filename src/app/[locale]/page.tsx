import { Ear, Music4, Timer, TrendingUp } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { HeroSection } from "@/components/hero-section";
import { NoteCard } from "@/components/note-card";
import { ButtonLink } from "@/components/ui/button";
import { NOTES } from "@/lib/notes-data";
import { RevealSection } from "@/components/reveal-section";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const previewNotes = NOTES.slice(2, 8);

  const FEATURES = [
    { icon: Music4, title: t("feature1Title"), description: t("feature1Desc"), href: "/notas" },
    { icon: Ear, title: t("feature2Title"), description: t("feature2Desc"), href: "/afinador" },
    { icon: Timer, title: t("feature3Title"), description: t("feature3Desc"), href: "/metronomo" },
    { icon: TrendingUp, title: t("feature4Title"), description: t("feature4Desc"), href: "/progreso" },
  ];

  return (
    <>
      <HeroSection />

      <RevealSection className="container-page py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {t("featuresTitle")}
          </h2>
          <p className="mt-4 text-muted">{t("featuresSubtitle")}</p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-brass-400"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brass-500/10 text-accent">
                <feature.icon size={20} />
              </div>
              <h3 className="mt-5 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </RevealSection>

      <RevealSection className="border-y border-border bg-surface-muted/40 py-24 md:py-32">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                {t("exploreNotesTitle")}
              </h2>
              <p className="mt-3 max-w-lg text-muted">{t("exploreNotesDesc")}</p>
            </div>
            <ButtonLink href="/escalas" variant="secondary" size="md">
              {t("verTodas")}
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {previewNotes.map((note, i) => (
              <NoteCard key={note.id} note={note} index={i} />
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="container-page py-24 text-center md:py-32">
        <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">
          {t("ctaFinalTitle")}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted">{t("ctaFinalDesc")}</p>
        <div className="mt-8">
          <ButtonLink href="/notas/sol" size="lg">
            {t("ctaFinalButton")}
          </ButtonLink>
        </div>
      </RevealSection>
    </>
  );
}
