"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/routing";
import type { ScaleType } from "@/content/scales-data";
import type { NoteData } from "@/content/notes-data";
import { VexStaff } from "@/components/vex-staff";
import { ScalePlayer } from "@/components/scale-player";
import { LessonStageShell } from "@/components/lesson-stage-shell";
import { CardLink } from "@/components/ui/card";
import { track } from "@/lib/analytics";

/**
 * Hermana de NoteLessonStage para lecciones de escala: mismo marco (borde,
 * glow ambiente sincronizado con la reproducción), pentagrama, reproductor
 * y ahora también la digitación de cada nota — antes esta lección terminaba
 * en el pentagrama y no decía qué dedos mover, la única de las tres que no
 * enseñaba nada de digitación.
 */
export function ScaleLessonStage({ escala, notas }: { escala: ScaleType; notas: NoteData[] }) {
  const t = useTranslations("leccionEscala");
  const locale = useLocale() as AppLocale;
  const [sonando, setSonando] = useState(false);
  const nombre = escala.name[locale] ?? escala.name.es;
  const easyScoreNotes = notas.map((n) => `${n.pitchClass}${n.octave}/q`).join(", ");

  useEffect(() => {
    track("lesson_started", { tipo: "escala", slug: escala.slug });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPlayingChange = (playing: boolean) => {
    setSonando(playing);
    if (playing) track("lesson_audio_played", { tipo: "escala", slug: escala.slug });
  };

  return (
    <LessonStageShell activo={sonando}>
      <div className="flex flex-col gap-6 p-6 sm:p-10">
        <div className="rounded-2xl border border-border/70 bg-background/50 px-5 py-5">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-semibold tracking-tight">{nombre}</span>
            <span className="text-xs text-muted">{t("notas", { count: notas.length })}</span>
          </div>
          <div className="mt-2 overflow-x-auto" tabIndex={0} role="group" aria-label={nombre}>
            <VexStaff
              notes={easyScoreNotes}
              time={`${notas.length}/4`}
              width={Math.max(340, notas.length * 55)}
              height={120}
            />
          </div>
        </div>

        <ScalePlayer notes={notas} onPlayingChange={onPlayingChange} />

        <div>
          <h2 className="text-sm font-semibold text-muted">{t("digitaciones")}</h2>
          <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
            {notas.map((nota, i) => (
              <CardLink
                key={`${nota.id}-${i}`}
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
