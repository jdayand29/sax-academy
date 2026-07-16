import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, Gauge } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { NOTES, getAdjacentNotes, getNoteBySlug } from "@/content/notes-data";
import { FingeringDiagram } from "@/components/fingering-diagram";
import { NoteAudioPlayer } from "@/components/note-audio-player";
import { VideoPlaceholder } from "@/components/video-placeholder";
import { ExerciseList } from "@/components/exercise-list";
import { RevealSection } from "@/components/reveal-section";
import { MarkLearnedButton } from "@/components/mark-learned-button";
import { Card } from "@/components/ui/card";

interface NotePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return NOTES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return {};
  const title = `${(locale === "en" ? "Note" : locale === "pt" ? "Nota" : "Nota")} ${note.sharpEs ?? note.nameEs} (${note.sharpEn ?? note.nameEn})`;
  return {
    title,
    description: note.explanation[locale as AppLocale] ?? note.explanation.es,
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const l = locale as AppLocale;
  const t = await getTranslations("noteDetail");
  const tDiff = await getTranslations("difficulty");
  const tLevel = await getTranslations("exercises");
  const tGoals = await getTranslations("noteExerciseGoals");

  const { prev, next } = getAdjacentNotes(note.id);
  const displayEs = note.sharpEs ?? note.nameEs;
  const displayEn = note.sharpEn ?? note.nameEn;
  const exerciseItems = [
    { level: tLevel("principiante"), goal: tGoals("goal1", { name: displayEs }), minutes: 5 },
    { level: tLevel("intermedio"), goal: tGoals("goal2", { name: displayEs }), minutes: 8 },
    { level: tLevel("avanzado"), goal: tGoals("goal3", { name: displayEs }), minutes: 10 },
  ];

  return (
    <div className="section-py">
      <div className="container-page">
        <nav className="flex items-center justify-between text-sm text-muted">
          <Link href="/escalas" className="hover:text-accent">
            {t("volverEscalas")}
          </Link>
          <div className="flex items-center gap-4">
            {prev && (
              <Link href={`/notas/${prev.slug}`} className="flex items-center gap-1 hover:text-accent">
                <ArrowLeft size={14} /> {prev.sharpEs ?? prev.nameEs}
              </Link>
            )}
            {next && (
              <Link href={`/notas/${next.slug}`} className="flex items-center gap-1 hover:text-accent">
                {next.sharpEs ?? next.nameEs} <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </nav>

        <RevealSection className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="text-sm font-medium text-accent">
                {tDiff(note.difficulty)}
              </span>
              <h1 className="mt-2 text-5xl font-semibold tracking-tight md:text-6xl">
                {displayEs} <span className="text-muted">({displayEn})</span>
              </h1>
              {note.flatEn && (
                <p className="mt-2 text-muted">
                  {t("enarmonico")}: {note.flatEs} / {note.flatEn}
                </p>
              )}
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm">
                <Gauge size={15} className="text-accent" />
                <span className="font-mono">{note.frequency.toFixed(2)} Hz</span>
              </div>
              <MarkLearnedButton lessonId={note.slug} />
            </div>
          </div>
        </RevealSection>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <RevealSection>
            <FingeringDiagram fingering={note.fingering} />
          </RevealSection>

          <RevealSection className="flex flex-col gap-6">
            <NoteAudioPlayer
              src={note.audio}
              label={t("audioLabel", { nombre: displayEs })}
            />

            <Card>
              <h2 className="font-semibold">{t("explicacion")}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {note.explanation[l] ?? note.explanation.es}
              </p>
            </Card>

            <Card>
              <h2 className="font-semibold">{t("consejos")}</h2>
              <ul className="mt-3 space-y-2">
                {(note.tips[l] ?? note.tips.es).map((tip) => (
                  <li key={tip} className="flex gap-2 text-sm text-muted">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brass-500" />
                    {tip}
                  </li>
                ))}
              </ul>
            </Card>
          </RevealSection>
        </div>

        <RevealSection className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">{t("videoTitle")}</h2>
          <p className="mt-2 max-w-2xl text-muted">
            {t("videoDesc", { nombre: displayEs })}
          </p>
          <div className="mt-6">
            <VideoPlaceholder title={`${t("videoTitle")} — ${displayEs}`} />
          </div>
        </RevealSection>

        <RevealSection className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">{t("ejerciciosTitle")}</h2>
          <p className="mt-2 max-w-2xl text-muted">
            {t("ejerciciosDesc", { nombre: displayEs })}
          </p>
          <div className="mt-6">
            <ExerciseList items={exerciseItems} />
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
