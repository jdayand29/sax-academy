import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const titleSize = {
  lg: "text-4xl md:text-h1",
  md: "text-3xl md:text-h2",
};

const subtitleSize = {
  lg: "mt-4 text-lg leading-relaxed text-muted",
  md: "mt-3 text-muted",
};

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  /** Texto plano o, cuando la traducción trae markup embebido (p. ej. un
   * `<strong>` vía t.raw()), un nodo con dangerouslySetInnerHTML. */
  subtitle?: ReactNode;
  /** "center" es para páginas-herramienta (afinador, metrónomo, progreso);
   * "left" para páginas de listado (notas, escalas, acordes, teoría, admin). */
  align?: "left" | "center";
  /** "lg" para el título principal de una página; "md" para páginas
   * secundarias/utilitarias (p. ej. admin). */
  size?: "lg" | "md";
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  size = "lg",
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-xl text-center" : "max-w-2xl",
        className
      )}
    >
      <span className="text-sm font-medium text-accent">{eyebrow}</span>
      <h1 className={cn("mt-3 font-semibold tracking-tight", titleSize[size])}>{title}</h1>
      {subtitle && <p className={subtitleSize[size]}>{subtitle}</p>}
    </div>
  );
}
