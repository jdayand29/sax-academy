"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Trash2, Upload } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { NOTES } from "@/lib/notes-data";
import { SCALE_TYPES } from "@/lib/scales-data";
import { CHORD_TYPES } from "@/lib/chords-data";
import type { AppLocale } from "@/i18n/routing";
import {
  addDraft,
  loadDrafts,
  removeDraft,
  type Draft,
  type DraftType,
} from "@/lib/admin-store";
import { cn } from "@/lib/utils";

const CONTENT_TYPES: DraftType[] = [
  "nota",
  "escala",
  "ejercicio",
  "video",
  "audio",
  "pdf",
  "imagen",
];

export function AdminPanel() {
  const t = useTranslations("admin");
  const tNav = useTranslations("nav");
  const locale = useLocale() as AppLocale;
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [type, setType] = useState<DraftType>("ejercicio");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [mounted, setMounted] = useState(false);

  const draftTypeLabel: Record<DraftType, string> = {
    nota: t("tipoNota"),
    escala: t("tipoEscala"),
    ejercicio: t("tipoEjercicio"),
    video: t("tipoVideo"),
    audio: t("tipoAudio"),
    pdf: t("tipoPdf"),
    imagen: t("tipoImagen"),
  };

  useEffect(() => {
    // Necesario: localStorage solo existe en cliente, así que el estado
    // inicial correcto no puede conocerse hasta después de hidratar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setDrafts(loadDrafts());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const next = addDraft({
      type,
      title: title.trim(),
      notes: notes.trim(),
      fileName: file?.name,
      fileSize: file?.size,
    });
    setDrafts(next);
    setTitle("");
    setNotes("");
    setFile(null);
  };

  const handleRemove = (id: string) => setDrafts(removeDraft(id));

  const stats = [
    { label: t("notasPublicadas"), value: NOTES.length },
    { label: t("escalasPublicadas"), value: SCALE_TYPES.length },
    { label: t("acordesPublicados"), value: CHORD_TYPES.length },
    { label: t("borradoresPendientes"), value: drafts.length },
  ];

  if (!mounted) {
    return <div className="h-96 animate-pulse rounded-3xl bg-surface-muted" />;
  }

  return (
    <div>
      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
        <div className="text-sm text-foreground/90">
          <p className="font-medium">{t("warningTitle")}</p>
          <p
            className="mt-1 text-muted"
            dangerouslySetInnerHTML={{ __html: t.raw("warningDesc") }}
          />
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-surface p-6">
            <p className="text-3xl font-semibold tabular-nums">{s.value}</p>
            <p className="text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-semibold">{t("agregarContenido")}</h2>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {CONTENT_TYPES.map((ct) => (
              <button
                key={ct}
                type="button"
                onClick={() => setType(ct)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  type === ct
                    ? "bg-brass-500 text-[#14120f]"
                    : "bg-surface-muted text-muted hover:text-foreground"
                )}
              >
                {draftTypeLabel[ct]}
              </button>
            ))}
          </div>

          <label className="mt-4 block text-xs font-medium text-muted">{t("titulo")}</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder={t("tituloPlaceholder")}
            className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brass-400"
          />

          <label className="mt-4 block text-xs font-medium text-muted">{t("notasDescripcion")}</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder={t("notasPlaceholder")}
            className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brass-400"
          />

          {["video", "audio", "pdf", "imagen"].includes(type) && (
            <div className="mt-4">
              <label className="block text-xs font-medium text-muted">{t("archivo")}</label>
              <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border px-3 py-3 text-sm text-muted hover:border-brass-400">
                <Upload size={15} />
                {file ? file.name : t("seleccionarArchivo")}
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
          )}

          <button
            type="submit"
            className="mt-5 w-full rounded-full bg-brass-500 px-5 py-2.5 text-sm font-medium text-[#14120f] hover:bg-brass-400"
          >
            {t("guardarBorrador")}
          </button>
        </form>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-semibold">{t("borradores")} ({drafts.length})</h2>
          {drafts.length === 0 ? (
            <p className="mt-3 text-sm text-muted">{t("sinBorradores")}</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {drafts.map((d) => (
                <li
                  key={d.id}
                  className="flex items-start justify-between gap-3 rounded-xl bg-surface-muted p-4"
                >
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-wide text-accent">
                      {draftTypeLabel[d.type]}
                    </span>
                    <p className="text-sm font-medium">{d.title}</p>
                    {d.notes && <p className="mt-1 text-xs text-muted">{d.notes}</p>}
                    {d.fileName && (
                      <p className="mt-1 text-xs text-muted">
                        📎 {d.fileName} ({Math.round((d.fileSize ?? 0) / 1024)} KB)
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemove(d.id)}
                    aria-label={t("descartar", { title: d.title })}
                    className="shrink-0 text-muted hover:text-rose-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
        <h2 className="font-semibold">{t("contenidoPublicado")}</h2>
        <p className="mt-1 text-sm text-muted">{t("contenidoPublicadoDesc")}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wide text-muted">
              {t("tipoNota")}
            </h3>
            <ul className="mt-2 space-y-1 text-sm">
              {NOTES.map((n) => (
                <li key={n.id}>{n.sharpEs ?? n.nameEs}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wide text-muted">
              {t("tipoEscala")}
            </h3>
            <ul className="mt-2 space-y-1 text-sm">
              {SCALE_TYPES.map((s) => (
                <li key={s.slug}>{s.name[locale] ?? s.name.es}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wide text-muted">
              {tNav("acordes")}
            </h3>
            <ul className="mt-2 space-y-1 text-sm">
              {CHORD_TYPES.map((c) => (
                <li key={c.slug}>{c.name[locale] ?? c.name.es}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
