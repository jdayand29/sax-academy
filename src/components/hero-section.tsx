"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0a0908]">
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-50"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-poster.jpg"
        >
          <source src="/video/hero-background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908]/60 via-[#0a0908]/70 to-[#0a0908]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(219,166,72,0.18),transparent_60%)]" />
      </div>

      <div className="container-page relative z-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-block rounded-full border border-brass-500/40 bg-brass-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-brass-400"
        >
          La forma más clara de aprender saxofón
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Aprende Saxofón de forma{" "}
          <span className="bg-gradient-to-r from-brass-300 via-brass-400 to-brass-500 bg-clip-text text-transparent">
            visual e interactiva
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-xl text-lg text-white/70"
        >
          Digitaciones claras, audio real de saxofón, afinador en tiempo real
          y un metrónomo profesional — todo en un solo lugar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <ButtonLink href="/notas" size="lg" variant="primary">
            Comenzar
          </ButtonLink>
          <ButtonLink
            href="/escalas"
            size="lg"
            variant="secondary"
            className="border-white/20 bg-white/5 text-white hover:border-brass-400 hover:text-brass-300"
          >
            Explorar Escalas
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
