"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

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

      /** VexFlow dibuja en negro fijo por defecto — invisible sobre el
       * fondo oscuro del tema dark. currentColor hereda el color de texto
       * del contenedor (ya themeado vía --foreground), así el pentagrama
       * se ve bien en ambos temas sin duplicar lógica de color acá. */
      const context = vf.getContext();
      context.setFillStyle("currentColor");
      context.setStrokeStyle("currentColor");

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

  return (
    <div
      ref={containerRef}
      id={elementId}
      style={{ width, height }}
      className={cn("text-foreground", className)}
    />
  );;
}
