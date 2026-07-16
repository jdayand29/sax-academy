"use client";

import { getAudioContext, loadAudioBuffer } from "./audio-engine";
import type { NoteData } from "@/content/notes-data";

export async function playNoteSequence(notes: NoteData[], noteDuration = 0.4) {
  const ctx = getAudioContext();
  const buffers = await Promise.all(notes.map((n) => loadAudioBuffer(n.audio)));

  let t = ctx.currentTime + 0.05;
  const sources: AudioBufferSourceNode[] = [];

  buffers.forEach((buffer) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.9, t);
    gain.gain.setValueAtTime(0.9, t + noteDuration - 0.05);
    gain.gain.linearRampToValueAtTime(0, t + noteDuration);
    source.connect(gain).connect(ctx.destination);
    source.start(t);
    source.stop(t + noteDuration + 0.05);
    sources.push(source);
    t += noteDuration;
  });

  return { endsAt: t, sources };
}
