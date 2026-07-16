"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { EASE_PREMIUM } from "@/lib/motion";

export function HeroSection() {
  const t = useTranslations("home");

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0a0908]">
      {/* Fondo decorativo: antes había un <video> apuntando a
          /video/hero-background.mp4 + poster /images/hero-poster.jpg,
          ninguno de los dos existía en public/ (el hero se veía negro
          y vacío). Se reemplaza por un tratamiento propio sin
          dependencias externas; el saxofón interactivo real es el
          componente central de la Fase 3, no un fondo decorativo. */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#161310] via-[#0d0b09] to-[#0a0908]" />
        <motion.div
          aria-hidden
          animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full bg-brass-500/25 blur-[120px]"
        />
        <motion.div
          aria-hidden
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-brass-700/20 blur-[100px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908]/40 via-[#0a0908]/60 to-[#0a0908]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(219,166,72,0.18),transparent_60%)]" />
      </div>

      <div className="container-page relative z-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-block rounded-full border border-brass-500/40 bg-brass-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-brass-400"
        >
          {t("badge")}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_PREMIUM }}
          className="mx-auto max-w-4xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {t("title")}{" "}
          <span className="bg-gradient-to-r from-brass-300 via-brass-400 to-brass-500 bg-clip-text text-transparent">
            {t("titleHighlight")}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE_PREMIUM }}
          className="mx-auto mt-6 max-w-xl text-lg text-white/70"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE_PREMIUM }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <ButtonLink href="/notas" size="lg" variant="primary">
            {t("ctaComenzar")}
          </ButtonLink>
          <ButtonLink
            href="/escalas"
            size="lg"
            variant="secondary"
            className="border-white/20 bg-white/5 text-white hover:border-brass-400 hover:text-brass-300"
          >
            {t("ctaExplorarEscalas")}
          </ButtonLink>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/40"
      >
        <ChevronDown size={22} />
      </motion.div>
    </section>
  );
}
