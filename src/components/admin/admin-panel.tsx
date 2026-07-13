"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Trash2, Upload } from "lucide-react";
import { NOTES } from "@/lib/notes-data";
import { SCALE_TYPES } from "@/lib/scales-data";
import { CHORD_TYPES } from "@/lib/chords-data";
import {
  addDraft,
  loadDrafts,
  removeDraft,
  type Draft,
  type DraftType,
} from "@/lib/admin-store";
import { cn } from "@/lib/utils";

const DRAFT_TYPE_LABEL: Record<DraftType, string> = {
  nota: "Nota",
  escala: "Escala",
  ejercicio: "Ejercicio",
  video: "Video",
  audio: "Audio",
  pdf: "PDF",
  imagen: "Imagen",
};

const CONTENT_TYPES = Object.keys(DRAFT_TYPE_LABEL) as DraftType[];

export function AdminPanel() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [type, setType] = useState<DraftType>("ejercicio");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [mounted, setMounted] = useState(false);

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
    { label: "Notas publicadas", value: NOTES.length },
    { label: "Escalas publicadas", value: SCALE_TYPES.length },
    { label: "Acordes publicados", value: CHORD_TYPES.length },
    { label: "Borradores pendientes", value: drafts.length },
  ];

  if (!mounted) {
    return <div className="h-96 animate-pulse rounded-3xl bg-surface-muted" />;
  }

  return (
    <div>
      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
        <div className="text-sm text-foreground/90">
          <p className="font-medium">Este panel no persiste ni publica archivos todavía.</p>
          <p className="mt-1 text-muted">
            No hay backend conectado, así que lo que agregues aquí se guarda
            solo como <strong>borrador local</strong> en este navegador (no se
            sube a ningún servidor, no es visible para otros usuarios, y no
            tiene autenticación real). Para publicar contenido de verdad,
            conecta un backend (Supabase Storage, S3, etc.) y estas mismas
            pantallas se pueden cablear a esa API.
          </p>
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
          <h2 className="font-semibold">Agregar contenido</h2>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {CONTENT_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  type === t
                    ? "bg-brass-500 text-[#14120f]"
                    : "bg-surface-muted text-muted hover:text-foreground"
                )}
              >
                {DRAFT_TYPE_LABEL[t]}
              </button>
            ))}
          </div>

          <label className="mt-4 block text-xs font-medium text-muted">Título</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Ej. Ejercicio de arpegios en Do mayor"
            className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brass-400"
          />

          <label className="mt-4 block text-xs font-medium text-muted">Notas / descripción</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="Objetivo, nivel, contexto…"
            className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brass-400"
          />

          {["video", "audio", "pdf", "imagen"].includes(type) && (
            <div className="mt-4">
              <label className="block text-xs font-medium text-muted">Archivo</label>
              <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border px-3 py-3 text-sm text-muted hover:border-brass-400">
                <Upload size={15} />
                {file ? file.name : "Seleccionar archivo…"}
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
            Guardar borrador
          </button>
        </form>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-semibold">Borradores ({drafts.length})</h2>
          {drafts.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No hay borradores todavía.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {drafts.map((d) => (
                <li
                  key={d.id}
                  className="flex items-start justify-between gap-3 rounded-xl bg-surface-muted p-4"
                >
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-wide text-accent">
                      {DRAFT_TYPE_LABEL[d.type]}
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
                    aria-label={`Descartar borrador ${d.title}`}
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
        <h2 className="font-semibold">Contenido publicado</h2>
        <p className="mt-1 text-sm text-muted">
          Proviene directamente de los datos del sitio (solo lectura desde aquí).
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wide text-muted">Notas</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {NOTES.map((n) => (
                <li key={n.id}>{n.sharpEs ?? n.nameEs}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wide text-muted">Escalas</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {SCALE_TYPES.map((s) => (
                <li key={s.slug}>{s.nameEs}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wide text-muted">Acordes</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {CHORD_TYPES.map((c) => (
                <li key={c.slug}>{c.nameEs}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
