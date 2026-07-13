"use client";

import { CHORD_TYPES, getChordNotes, type ChordType } from "@/lib/chords-data";
import { VexStaff } from "@/components/vex-staff";
import { ScalePlayer } from "@/components/scale-player";

export function ChordCard({ chord }: { chord: ChordType }) {
  const notes = getChordNotes(chord);
  const stacked = `(${notes.map((n) => `${n.pitchClass}${n.octave}`).join(" ")})/q`;
  const arpeggio = notes.map((n) => `${n.pitchClass}${n.octave}/q`).join(", ");
  const easyScoreNotes = `${stacked}, ${arpeggio}`;
  const time = `${notes.length + 1}/4`;

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-medium uppercase tracking-wide text-accent">
            {chord.category}
          </span>
          <h3 className="mt-1 text-lg font-semibold">{chord.nameEs}</h3>
          <p className="text-sm text-muted">
            {chord.nameEn} · <span className="font-mono">{chord.symbol}</span>
          </p>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted">{chord.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {chord.degreeLabels.map((label, i) => (
          <span
            key={label}
            className="rounded-full bg-surface-muted px-2.5 py-1 text-xs text-muted"
          >
            {notes[i].sharpEs ?? notes[i].nameEs} · {label}
          </span>
        ))}
      </div>

      <div className="mt-5 overflow-x-auto">
        <VexStaff notes={easyScoreNotes} time={time} width={220} height={140} />
      </div>

      <div className="mt-4">
        <ScalePlayer notes={notes} />
      </div>
    </div>
  );
}

export function ChordGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {CHORD_TYPES.map((chord) => (
        <ChordCard key={chord.slug} chord={chord} />
      ))}
    </div>
  );
}
