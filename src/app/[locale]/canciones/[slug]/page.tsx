import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { SONGS, getCancionBySlug } from "@/content/songs-data";
import { getNoteBySlug } from "@/content/notes-data";
import { SongPlayer } from "@/components/song-player";
import { SongNotationStrip } from "@/components/song-notation-strip";
import { RevealSection } from "@/components/reveal-section";
import { Card, CardLink } from "@/components/ui/card";
import { TrackView } from "@/components/track-view";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return SONGS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const cancion = getCancionBySlug(slug);
  if (!cancion) return {};
  const l = locale as AppLocale;
  return { title: cancion.titulo[l] ?? cancion.titulo.es };
}

export default async function CancionPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const cancion = getCancionBySlug(slug);
  if (!cancion) notFound();

  const l = locale as AppLocale;
  const t = await getTranslations("cancionDetail");
  const tDiff = await getTranslations("difficulty");
  const titulo = cancion.titulo[l] ?? cancion.titulo.es;

  const notasRequisito = cancion.notasRequisito
    .map((notaSlug) => getNoteBySlug(notaSlug))
    .filter((n) => n !== undefined);

  return (
    <div className="section-py">
      <TrackView event="song_opened" properties={{ slug: cancion.slug }} />
      <div className="container-page max-w-3xl">
        <Link href="/canciones" className="text-sm text-muted hover:text-accent">
          {t("volver")}
        </Link>

        <RevealSection className="mt-8">
          <span className="text-sm font-medium text-accent">{tDiff(cancion.dificultad)}</span>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">{titulo}</h1>
          <p className="mt-2 text-muted">
            {t("duracionEstimada", { minutos: cancion.duracionEstimadaMinutos })}
          </p>
        </RevealSection>

        <RevealSection className="mt-10">
          <Card padding="lg" className="overflow-x-auto" tabIndex={0} role="group" aria-label={titulo}>
            <SongNotationStrip secuencia={cancion.secuencia} />
          </Card>
        </RevealSection>

        <RevealSection className="mt-6">
          <SongPlayer secuencia={cancion.secuencia} />
        </RevealSection>

        <RevealSection className="mt-10">
          <h2 className="font-semibold">{t("notasRequisito")}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {notasRequisito.map((nota) => (
              <CardLink
                key={nota.slug}
                href={`/notas/${nota.slug}`}
                padding="xs"
                className="flex flex-col items-center text-center"
              >
                <span className="text-lg font-semibold">{nota.sharpEs ?? nota.nameEs}</span>
                <span className="text-xs text-muted">{nota.sharpEn ?? nota.nameEn}</span>
              </CardLink>
            ))}
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
