"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import type { Cancion } from "@/content/songs-data";
import { getNoteBySlug } from "@/content/notes-data";
import { SongNotationStrip } from "@/components/song-notation-strip";
import { SongPlayer } from "@/components/song-player";
import { LessonStageShell } from "@/components/lesson-stage-shell";
import { CardLink } from "@/components/ui/card";
import { track } from "@/lib/analytics";

/**
 * Hermana de NoteLessonStage/ScaleLessonStage para lecciones de canción.
 * Antes esta era la lección más pobre del producto: un botón de play y
 * nada más, ni siquiera qué notas componen la melodía. Ahora reutiliza la
 * tira de notación y la grilla de "notas que necesitás conocer" que ya
 * existían en /canciones/[slug] pero nunca se habían conectado acá.
 */
export function SongLessonStage({ cancion, nombre }: { cancion: Cancion; nombre: string }) {
  const t = useTranslations("cancionDetail");
  const [sonando, setSonando] = useState(false);
  const notasRequisito = cancion.notasRequisito
    .map((slug) => getNoteBySlug(slug))
    .filter((n) => n !== undefined);

  useEffect(() => {
    track("lesson_started", { tipo: "cancion", slug: cancion.slug });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPlayingChange = (playing: boolean) => {
    setSonando(playing);
    if (playing) track("lesson_audio_played", { tipo: "cancion", slug: cancion.slug });
  };

  return (
    <LessonStageShell activo={sonando}>
      <div className="flex flex-col gap-6 p-6 sm:p-10">
        <div className="rounded-2xl border border-border/70 bg-background/50 px-5 py-5">
          <span className="text-2xl font-semibold tracking-tight">{nombre}</span>
          <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label={nombre}>
            <SongNotationStrip secuencia={cancion.secuencia} />
          </div>
        </div>

        <SongPlayer secuencia={cancion.secuencia} onPlayingChange={onPlayingChange} />

        <div>
          <h2 className="text-sm font-semibold text-muted">{t("notasRequisito")}</h2>
          <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
            {notasRequisito.map((nota) => (
              <CardLink
                key={nota.slug}
                href={`/notas/${nota.slug}`}
                padding="xs"
                className="flex flex-col items-center text-center"
              >
                <span className="text-base font-semibold">{nota.sharpEs ?? nota.nameEs}</span>
                <span className="text-xs text-muted">{nota.sharpEn ?? nota.nameEn}</span>
              </CardLink>
            ))}
          </div>
        </div>
      </div>
    </LessonStageShell>
  );
}
