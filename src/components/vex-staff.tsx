"use client";

import { useEffect, useId, useRef } from "react";

interface VexStaffProps {
  notes: string;
  clef?: "treble" | "bass";
  time?: string;
  width?: number;
  height?: number;
  className?: string;
}

export function VexStaff({
  notes,
  clef = "treble",
  time = "4/4",
  width = 340,
  height = 150,
  className,
}: VexStaffProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const elementId = `vf-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { Factory } = await import("vexflow");
      if (cancelled || !containerRef.current) return;

      containerRef.current.innerHTML = "";
      const vf = new Factory({
        renderer: { elementId, width, height },
      });
      const score = vf.EasyScore();
      const system = vf.System({ width: width - 20 });

      system
        .addStave({
          voices: [score.voice(score.notes(notes), { time })],
        })
        .addClef(clef)
        .addTimeSignature(time);

      vf.draw();
    })();

    return () => {
      cancelled = true;
    };
  }, [notes, clef, time, width, height, elementId]);

  return <div ref={containerRef} id={elementId} className={className} />;
}
