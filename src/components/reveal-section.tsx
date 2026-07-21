"use client";

import { motion } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { fadeUp } from "@/lib/motion";

interface RevealSectionProps extends Omit<ComponentPropsWithoutRef<typeof motion.section>, "children"> {
  children: ReactNode;
}

/** Pasa el resto de las props (tabIndex, role, aria-label…) al <section>
 * real — necesario para las pocas veces que este mismo bloque también
 * hace de contenedor con scroll horizontal (ver hallazgo de auditoría:
 * esas regiones necesitan ser enfocables por teclado para scrollear). */
export function RevealSection({ children, className, ...rest }: RevealSectionProps) {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={className}
      {...rest}
    >
      {children}
    </motion.section>
  );
}
