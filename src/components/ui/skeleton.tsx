import { cn } from "@/lib/utils";

/**
 * Bloque de carga único para toda la app. Antes cada pantalla resolvía
 * "cargando" a su manera (Home mostraba texto plano, Progreso/Perfil un
 * bloque pulsante) — un mismo estado no debería sentirse distinto según
 * en qué pantalla aparezca.
 */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-surface-muted", className)} />;
}
