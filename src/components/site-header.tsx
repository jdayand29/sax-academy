"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, User, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { SearchPalette } from "@/components/search-palette";
import { LanguageSwitcher } from "@/components/language-switcher";
import { cn } from "@/lib/utils";
import { EASE_PREMIUM } from "@/lib/motion";

export function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const NAV_LINKS = [
    { href: "/aprender", label: t("aprender") },
    { href: "/canciones", label: t("canciones") },
    { href: "/explorar", label: t("explorar") },
    { href: "/herramientas", label: t("herramientas") },
    { href: "/progreso", label: t("progreso") },
  ];

  /** Onboarding es una sola decisión enfocada — mostrarle el menú completo
   * (6 links + buscador + perfil) es darle 8 salidas de una pantalla que
   * necesita cero distracciones. Mismo logo, sin el resto del cromado. */
  const enfocado = pathname === "/onboarding";

  if (enfocado) {
    return (
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brass-500 text-[#14120f]">
              ♪
            </span>
            Sax Academy
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brass-500 text-[#14120f]">
            ♪
          </span>
          Sax Academy
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-accent"
                    : "text-foreground/70 hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <SearchPalette />
          <LanguageSwitcher />
          <ThemeToggle />
          <Link
            href="/perfil"
            aria-label={t("perfil")}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors hover:border-brass-400 hover:text-accent",
              pathname === "/perfil" ? "text-accent" : "text-foreground/70"
            )}
          >
            <User size={16} />
          </Link>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={t("abrirMenu")}
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            className="overflow-hidden border-t border-border/60 lg:hidden"
          >
            <div className="container-page flex flex-col py-2">
              {[...NAV_LINKS, { href: "/perfil", label: t("perfil") }].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 text-sm font-medium text-foreground/80 hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
