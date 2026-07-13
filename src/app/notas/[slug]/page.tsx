import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Gauge } from "lucide-react";
import { NOTES, getAdjacentNotes, getNoteBySlug } from "@/lib/notes-data";
import { FingeringDiagram } from "@/components/fingering-diagram";
import { NoteAudioPlayer } from "@/components/note-audio-player";
import { VideoPlaceholder } from "@/components/video-placeholder";
import { NoteExercises } from "@/components/note-exercises";
import { RevealSection } from "@/components/reveal-section";
import { MarkLearnedButton } from "@/components/mark-learned-button";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return NOTES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return {};
  const title = `Nota ${note.sharpEs ?? note.nameEs} (${note.sharpEn ?? note.nameEn})`;
  return {
    title,
    description: note.explanation,
  };
}

const DIFFICULTY_LABEL = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
} as const;

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const { prev, next } = getAdjacentNotes(note.id);
  const displayEs = note.sharpEs ?? note.nameEs;
  const displayEn = note.sharpEn ?? note.nameEn;

  return (
    <div className="py-16 md:py-24">
      <div className="container-page">
        <nav className="flex items-center justify-between text-sm text-muted">
          <Link href="/escalas" className="hover:text-accent">
            ← Volver a Escalas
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
                {DIFFICULTY_LABEL[note.difficulty]}
              </span>
              <h1 className="mt-2 text-5xl font-semibold tracking-tight md:text-6xl">
                Nota {displayEs} <span className="text-muted">({displayEn})</span>
              </h1>
              {note.flatEn && (
                <p className="mt-2 text-muted">
                  Enarmónico: {note.flatEs} / {note.flatEn}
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
            <NoteAudioPlayer src={note.audio} label={`Do real de saxofón — ${displayEs}`} />

            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-semibold">Explicación</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{note.explanation}</p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-semibold">Consejos</h2>
              <ul className="mt-3 space-y-2">
                {note.tips.map((tip) => (
                  <li key={tip} className="flex gap-2 text-sm text-muted">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brass-500" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </RevealSection>
        </div>

        <RevealSection className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">Video de la técnica</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Colocación de la boca, cómo soplar, errores comunes y cómo lograr
            un sonido limpio en {displayEs}.
          </p>
          <div className="mt-6">
            <VideoPlaceholder title={`Técnica de ${displayEs}`} />
          </div>
        </RevealSection>

        <RevealSection className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">Ejercicios</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Practica {displayEs} en tres niveles de dificultad progresiva.
          </p>
          <div className="mt-6">
            <NoteExercises note={note} />
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
