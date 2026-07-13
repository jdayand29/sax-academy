"use client";

const STORAGE_KEY = "sax-academy-progress";

export interface ProgressState {
  xp: number;
  streakCurrent: number;
  streakLongest: number;
  lastPracticeDate: string | null;
  totalPracticeMinutes: number;
  completedLessons: string[];
}

const DEFAULT_STATE: ProgressState = {
  xp: 0,
  streakCurrent: 0,
  streakLongest: 0,
  lastPracticeDate: null,
  totalPracticeMinutes: 0,
  completedLessons: [],
};

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string) {
  return Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86_400_000);
}

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

function save(state: ProgressState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function touchStreak(state: ProgressState): ProgressState {
  const today = todayISO();
  if (state.lastPracticeDate === today) return state;

  const streakCurrent = state.lastPracticeDate
    ? daysBetween(state.lastPracticeDate, today) === 1
      ? state.streakCurrent + 1
      : 1
    : 1;

  return {
    ...state,
    streakCurrent,
    streakLongest: Math.max(state.streakLongest, streakCurrent),
    lastPracticeDate: today,
  };
}

export function completeLesson(lessonId: string, xpGain = 10): ProgressState {
  const current = loadProgress();
  if (current.completedLessons.includes(lessonId)) return current;

  const next = touchStreak({
    ...current,
    xp: current.xp + xpGain,
    completedLessons: [...current.completedLessons, lessonId],
  });
  save(next);
  return next;
}

export function logPracticeMinutes(minutes: number): ProgressState {
  const next = touchStreak(loadProgress());
  const withMinutes = { ...next, totalPracticeMinutes: next.totalPracticeMinutes + minutes };
  save(withMinutes);
  return withMinutes;
}

export function getLevel(xp: number) {
  return Math.floor(xp / 100) + 1;
}
