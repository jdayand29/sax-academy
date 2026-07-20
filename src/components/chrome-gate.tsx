"use client";

import type { ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";

/**
 * Oculta cromado compartido (footer) en rutas puntuales que necesitan foco
 * total — hoy solo /onboarding. El layout raíz es un Server Component sin
 * acceso directo al pathname; este wrapper cliente decide si monta el
 * cromado, pero el contenido recibido como `children` (SiteFooter) sigue
 * resolviéndose en el servidor como siempre.
 */
export function HideOnRoutes({ routes, children }: { routes: string[]; children: ReactNode }) {
  const pathname = usePathname();
  if (routes.includes(pathname)) return null;
  return <>{children}</>;
}
