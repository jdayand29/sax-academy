import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { SCALE_TYPES, getScaleBySlug, getScaleNotes } from "@/content/scales-data";
import { VexStaff } from "@/components/vex-staff";
import { ScalePlayer } from "@/components/scale-player";
import { VideoPlaceholder } from "@/components/video-placeholder";
import { ExerciseList } from "@/components/exercise-list";
import { RevealSection } from "@/components/reveal-section";
import { Card, CardLink } from "@/components/ui/card";

interface ScalePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return SCALE_TYPES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ScalePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const scale = getScaleBySlug(slug);
  if (!scale) return {};
  const l = locale as AppLocale;
  return {
    title: scale.name[l] ?? scale.name.es,
    description: scale.description[l] ?? scale.description.es,
  };
}

export default async function ScalePage({ params }: ScalePageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const scale = getScaleBySlug(slug);
  if (!scale) notFound();

  const l = locale as AppLocale;
  const t = await getTranslations("scaleDetail");
  const tDiff = await getTranslations("difficulty");
  const tLevel = await getTranslations("exercises");
  const tGoals = await getTranslations("scaleExerciseGoals");

  const notes = getScaleNotes(scale);
  const easyScoreNotes = notes.map((n) => `${n.pitchClass}${n.octave}/q`).join(", ");
  const time = `${notes.length}/4`;
  const width = Math.max(340, notes.length * 55);
  const scaleName = scale.name[l] ?? scale.name.es;
  const exerciseItems = [
    { level: tLevel("principiante"), goal: tGoals("goal1", { name: scaleName }), minutes: 6 },
    { level: tLevel("intermedio"), goal: tGoals("goal2", { name: scaleName }), minutes: 8 },
    { level: tLevel("avanzado"), goal: tGoals("goal3", { name: scaleName }), minutes: 12 },
  ];

  return (
    <div className="section-py">
      <div className="container-page">
        <Link href="/escalas" className="text-sm text-muted hover:text-accent">
          {t("volver")}
        </Link>

        <RevealSection className="mt-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <span className="text-sm font-medium text-accent">
                {tDiff(scale.difficulty)}
              </span>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">
                {scaleName}
              </h1>
              <p className="mt-1 text-muted">{scale.nameEn} · {t("tonica")}</p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            {scale.description[l] ?? scale.description.es}
          </p>
        </RevealSection>

        <RevealSection className="mt-12">
          <Card padding="lg" className="overflow-x-auto" tabIndex={0} role="group" aria-label={scaleName}>
            <VexStaff notes={easyScoreNotes} time={time} width={width} height={150} />
          </Card>
        </RevealSection>

        <RevealSection className="mt-6">
          <ScalePlayer notes={notes} />
        </RevealSection>

        <RevealSection className="mt-8">
          <h2 className="font-semibold">{t("notasDigitacion")}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {notes.map((note, i) => (
              <CardLink
                key={`${note.id}-${i}`}
                href={`/notas/${note.slug}`}
                padding="xs"
                className="flex flex-col items-center text-center"
              >
                <span className="text-lg font-semibold">{note.sharpEs ?? note.nameEs}</span>
                <span className="text-xs text-muted">{note.sharpEn ?? note.nameEn}</span>
              </CardLink>
            ))}
          </div>
        </RevealSection>

        <RevealSection className="mt-8">
          <h2 className="font-semibold">{t("consejos")}</h2>
          <ul className="mt-3 space-y-2">
            {(scale.tips[l] ?? scale.tips.es).map((tip) => (
              <li key={tip} className="flex gap-2 text-sm text-muted">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brass-500" />
                {tip}
              </li>
            ))}
          </ul>
        </RevealSection>

        <RevealSection className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">{t("videoTitle")}</h2>
          <div className="mt-6">
            <VideoPlaceholder title={`${t("videoTitle")} — ${scaleName}`} />
          </div>
        </RevealSection>

        <RevealSection className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">{t("ejerciciosTitle")}</h2>
          <div className="mt-6">
            <ExerciseList items={exerciseItems} />
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
