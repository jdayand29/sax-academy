"use client";

import { getAudioContext, loadAudioBuffer } from "./audio-engine";
import type { CancionNota } from "@/content/songs-data";
import { getNoteBySlug } from "@/content/notes-data";

/**
 * AUDIO-002: reproduce una canción completa. A diferencia de
 * playNoteSequence (escalas, duración fija por nota), cada paso de una
 * canción trae su propia duración — el motor de audio real ya existente
 * (audio-engine.ts) es el mismo, solo cambia cómo se agenda cada nota.
 */
export async function playSongSequence(secuencia: CancionNota[], velocidad = 1) {
  const ctx = getAudioContext();
  const notas = secuencia.map((paso) => getNoteBySlug(paso.notaSlug)).filter(Boolean);
  const buffers = await Promise.all(notas.map((n) => loadAudioBuffer(n!.audio)));

  let t = ctx.currentTime + 0.05;
  const sources: AudioBufferSourceNode[] = [];

  buffers.forEach((buffer, i) => {
    const duracion = secuencia[i].duracion / velocidad;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.9, t);
    gain.gain.setValueAtTime(0.9, t + Math.max(0.05, duracion - 0.05));
    gain.gain.linearRampToValueAtTime(0, t + duracion);
    source.connect(gain).connect(ctx.destination);
    source.start(t);
    source.stop(t + duracion + 0.05);
    sources.push(source);
    t += duracion;
  });

  return { endsAt: t, sources };
}
