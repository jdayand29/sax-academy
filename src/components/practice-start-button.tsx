"use client";

import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { track } from "@/lib/analytics";

/** El único botón de "Mi práctica de hoy" (página de servidor) que
 * necesita disparar analítica antes de navegar. */
export function PracticeStartButton({
  href,
  lecciones,
  children,
}: {
  href: string;
  lecciones: number;
  children: ReactNode;
}) {
  return (
    <ButtonLink href={href} size="lg" onClick={() => track("practice_started", { lecciones })}>
      {children}
    </ButtonLink>
  );
}
