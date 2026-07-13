"use client";

const STORAGE_KEY = "sax-academy-admin-drafts";

export type DraftType =
  | "nota"
  | "escala"
  | "ejercicio"
  | "video"
  | "audio"
  | "pdf"
  | "imagen";

export interface Draft {
  id: string;
  type: DraftType;
  title: string;
  notes: string;
  fileName?: string;
  fileSize?: number;
  createdAt: string;
}

export function loadDrafts(): Draft[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Draft[]) : [];
  } catch {
    return [];
  }
}

function save(drafts: Draft[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
}

export function addDraft(input: Omit<Draft, "id" | "createdAt">): Draft[] {
  const draft: Draft = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const next = [draft, ...loadDrafts()];
  save(next);
  return next;
}

export function removeDraft(id: string): Draft[] {
  const next = loadDrafts().filter((d) => d.id !== id);
  save(next);
  return next;
}
