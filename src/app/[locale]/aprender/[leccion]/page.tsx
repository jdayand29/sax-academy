import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { getAllLecciones, getLeccionBySlug } from "@/content/units-data";
import { getNoteBySlug } from "@/content/notes-data";
import { getScaleBySlug, getScaleNotes } from "@/content/scales-data";
import { getCancionBySlug } from "@/content/songs-data";
import { NoteLessonStage } from "@/components/note-lesson-stage";
import { ScaleLessonStage } from "@/components/scale-lesson-stage";
import { SongLessonStage } from "@/components/song-lesson-stage";
import { RevealSection } from "@/components/reveal-section";
import { LeccionCompletarButton } from "@/components/leccion-completar-button";

interface LeccionPageProps {
  params: Promise<{ locale: string; leccion: string }>;
}

export function generateStaticParams() {
  return getAllLecciones().map(({ leccion }) => ({ leccion: leccion.slug }));
}

export async function generateMetadata({ params }: LeccionPageProps): Promise<Metadata> {
  const { locale, leccion: slug } = await params;
  const encontrado = getLeccionBySlug(slug);
  if (!encontrado) return {};
  const l = locale as AppLocale;
  return { title: encontrado.leccion.objetivo[l] ?? encontrado.leccion.objetivo.es };
}

export default async function LeccionPage({ params }: LeccionPageProps) {
  const { locale, leccion: slug } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;

  const encontrado = getLeccionBySlug(slug);
  if (!encontrado) notFound();
  const { leccion } = encontrado;

  const tDiff = await getTranslations("difficulty");

  let nombreContenido = "";
  let contenido: React.ReactNode;

  if (leccion.tipo === "nota") {
    const nota = getNoteBySlug(leccion.contenidoSlug);
    if (!nota) notFound();
    nombreContenido = nota.sharpEs ?? nota.nameEs;
    contenido = <NoteLessonStage nota={nota} nombre={nombreContenido} />;
  } else if (leccion.tipo === "escala") {
    const escala = getScaleBySlug(leccion.contenidoSlug);
    if (!escala) notFound();
    nombreContenido = escala.name[l] ?? escala.name.es;
    const notas = getScaleNotes(escala);
    contenido = <ScaleLessonStage escala={escala} notas={notas} />;
  } else {
    const cancion = getCancionBySlug(leccion.contenidoSlug);
    if (!cancion) notFound();
    nombreContenido = cancion.titulo[l] ?? cancion.titulo.es;
    contenido = <SongLessonStage cancion={cancion} nombre={nombreContenido} />;
  }

  const containerMaxW = leccion.tipo === "nota" ? "max-w-4xl" : "max-w-3xl";

  return (
    <div className="section-py">
      <div className={`container-page ${containerMaxW}`}>
        <RevealSection className="text-center">
          <span className="text-sm font-medium text-accent">{tDiff(leccion.nivel)}</span>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
            {leccion.objetivo[l] ?? leccion.objetivo.es}
          </h1>
          <div className="mt-3 flex items-center justify-center gap-1.5 text-sm text-muted">
            <Clock size={14} />
            {leccion.minutos} min
          </div>
        </RevealSection>

        <RevealSection className="mt-10">{contenido}</RevealSection>

        <div className="mt-10 flex justify-center">
          <Suspense fallback={null}>
            <LeccionCompletarButton
              leccionSlug={leccion.slug}
              tipo={leccion.tipo}
              nombreContenido={nombreContenido}
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
