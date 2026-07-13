"use client";

import { useEffect, useId, useRef } from "react";

export function VexTieExample({
  width = 340,
  height = 150,
}: {
  width?: number;
  height?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const elementId = `vftie-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { Factory, StaveTie } = await import("vexflow");
      if (cancelled || !containerRef.current) return;

      containerRef.current.innerHTML = "";
      const vf = new Factory({ renderer: { elementId, width, height } });
      const score = vf.EasyScore();
      const system = vf.System({ width: width - 20 });

      const notes = score.notes("C4/h, C4/q", { stem: "up" });

      system
        .addStave({ voices: [score.voice(notes, { time: "3/4" })] })
        .addClef("treble")
        .addTimeSignature("3/4");

      vf.draw();

      new StaveTie({
        firstNote: notes[0],
        lastNote: notes[1],
        firstIndexes: [0],
        lastIndexes: [0],
      }).setContext(vf.getContext()).draw();
    })();

    return () => {
      cancelled = true;
    };
  }, [width, height, elementId]);

  return <div ref={containerRef} id={elementId} />;
}
