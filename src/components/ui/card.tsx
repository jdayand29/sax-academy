import { Link } from "@/i18n/navigation";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const paddings = {
  xs: "p-4",
  sm: "p-5",
  md: "p-6",
  lg: "p-6 md:p-8",
  xl: "p-8 md:p-12",
};

type Padding = keyof typeof paddings;

const base = "border border-border bg-surface shadow-card transition-all duration-300";

/** Expuesto para los pocos casos donde el elemento no puede ser un <div>
 * (p. ej. un <form>) pero debe verse como una Card. */
export function cardClassName({
  padding = "md",
  panel = false,
  interactive = false,
  className,
}: {
  padding?: Padding;
  panel?: boolean;
  interactive?: boolean;
  className?: string;
}) {
  return cn(
    base,
    panel ? "rounded-panel" : "rounded-card",
    paddings[padding],
    interactive && "group hover:-translate-y-1 hover:border-brass-400 hover:shadow-elevated",
    className
  );
}

interface CardProps extends ComponentPropsWithoutRef<"div"> {
  padding?: Padding;
  /** Superficies grandes/monolíticas (afinador, metrónomo, modales) usan un
   * radio mayor que las tarjetas de contenido estándar. */
  panel?: boolean;
  /** Aplica el tratamiento hover de elevación (usar en tarjetas clicables
   * que no son un Link — p. ej. dentro de un contenedor con onClick). */
  interactive?: boolean;
}

export function Card({ padding, panel, interactive, className, ...props }: CardProps) {
  return <div className={cardClassName({ padding, panel, interactive, className })} {...props} />;
}

interface CardLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  padding?: Padding;
  panel?: boolean;
}

/** Variante navegable de Card: mismo lenguaje visual que Card, siempre con
 * el tratamiento hover de elevación (es la razón de ser de un link-card). */
export function CardLink({ padding, panel, className, ...props }: CardLinkProps) {
  return <Link className={cardClassName({ padding, panel, interactive: true, className })} {...props} />;
}
