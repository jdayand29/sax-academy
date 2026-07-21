"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { buildSearchIndex, searchItems, type SearchItem } from "@/lib/search-index";
import { cn } from "@/lib/utils";
import { modalPop } from "@/lib/motion";
import { useFocusTrap } from "@/lib/use-focus-trap";

export function SearchPalette() {
  const t = useTranslations("search");
  const tNav = useTranslations("nav");
  const locale = useLocale() as AppLocale;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevQuery, setPrevQuery] = useState(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);
  const router = useRouter();
  useFocusTrap(dialogRef, open);

  const index = useMemo(
    () =>
      buildSearchIndex(locale, {
        nota: t("categoriaNota"),
        escala: t("categoriaEscala"),
        acorde: t("categoriaAcorde"),
        herramienta: t("categoriaHerramienta"),
        pagina: t("categoriaPagina"),
        afinador: tNav("afinador"),
        afinadorSub: t("afinadorSub"),
        metronomo: tNav("metronomo"),
        metronomoSub: t("metronomoSub"),
        progreso: tNav("progreso"),
        progresoSub: t("progresoSub"),
        teoria: tNav("teoria"),
        teoriaSub: t("teoriaSub"),
        escalasPage: tNav("escalas"),
        escalasPageSub: t("escalasPageSub"),
        notasPage: tNav("notas"),
        notasPageSub: t("notasPageSub"),
        acordesPage: tNav("acordes"),
        acordesPageSub: t("acordesPageSub"),
        aprender: tNav("aprender"),
        aprenderSub: t("aprenderSub"),
        canciones: tNav("canciones"),
        cancionesSub: t("cancionesSub"),
        explorar: tNav("explorar"),
        explorarSub: t("explorarSub"),
        herramientasPage: tNav("herramientas"),
        herramientasSub: t("herramientasSub"),
        perfil: tNav("perfil"),
        perfilSub: t("perfilSub"),
      }),
    [locale, t, tNav]
  );

  const results = searchItems(query, index);

  if (query !== prevQuery) {
    setPrevQuery(query);
    setActiveIndex(0);
  }

  const openPalette = () => {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  };

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) {
          setOpen(false);
        } else {
          openPalette();
        }
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const select = (item: SearchItem) => {
    setOpen(false);
    router.push(item.href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      select(results[activeIndex]);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openPalette}
        className="flex h-9 items-center gap-2 rounded-full border border-border px-3 text-sm text-muted transition-colors hover:border-brass-400 hover:text-foreground"
        aria-label={t("ariaLabel")}
      >
        <Search size={14} />
        <span className="hidden sm:inline">{tNav("buscar")}</span>
        <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] sm:inline">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-[#0a0908]/70 px-4 pt-24 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              ref={dialogRef}
              variants={modalPop}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={tNav("buscar")}
              className="w-full max-w-lg overflow-hidden rounded-card border border-border bg-surface shadow-floating"
            >
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <Search size={16} className="text-muted" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t("placeholder")}
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                  aria-label={t("ariaLabel")}
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("cerrar")}
                  className="text-muted hover:text-foreground"
                >
                  <X size={16} />
                </button>
              </div>

              <ul className="max-h-80 overflow-y-auto p-2">
                {results.length === 0 && (
                  <li className="px-3 py-6 text-center text-sm text-muted">
                    {t("sinResultados", { query })}
                  </li>
                )}
                {results.map((item, i) => (
                  <li key={item.href + item.title}>
                    <button
                      type="button"
                      onClick={() => select(item)}
                      onMouseEnter={() => setActiveIndex(i)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                        i === activeIndex ? "bg-brass-500/10 text-accent" : "text-foreground"
                      )}
                    >
                      <span>
                        <span className="font-medium">{item.title}</span>
                        <span className="ml-2 text-xs text-muted">{item.subtitle}</span>
                      </span>
                      <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted">
                        {item.category}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
