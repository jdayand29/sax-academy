"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { completeLesson, loadProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

export function MarkLearnedButton({ lessonId }: { lessonId: string }) {
  const t = useTranslations("noteDetail");
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Necesario: localStorage solo existe en cliente, así que el estado
    // inicial correcto no puede conocerse hasta después de hidratar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setDone(loadProgress().completedLessons.includes(lessonId));
  }, [lessonId]);

  const handleClick = () => {
    completeLesson(lessonId);
    setDone(true);
  };

  if (!mounted) {
    return <div className="h-11 w-48 rounded-full bg-surface-muted" aria-hidden />;
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={done}
      className={cn(
        "flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors",
        done
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          : "bg-brass-500 text-[#14120f] hover:bg-brass-400"
      )}
    >
      <Check size={16} />
      {done ? t("notaAprendida") : t("marcarAprendida")}
    </button>
  );
}
