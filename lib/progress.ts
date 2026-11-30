'use client';

import { useSyncExternalStore } from 'react';
import { addDays, nextStreak, streakAlive, todayKey } from './dates';

/** Leitner box intervals (days) for the mistakes review. Box 4+ = mastered. */
const INTERVALS = [0, 1, 3, 7, 14];

export interface Progress {
  v: 1;
  started: boolean;
  xp: number;
  completed: Record<string, { best: number; at: string }>;
  streak: { count: number; last: string | null };
  review: Record<string, { box: number; due: string }>;
  rank: number; // last rank the player has been shown (for promotion moments)
  demo: boolean;
}

const KEY = 'traders-book-progress-v1';
const DEFAULT: Progress = {
  v: 1, started: false, xp: 0, completed: {}, streak: { count: 0, last: null }, review: {}, rank: 1, demo: false,
};

let state: Progress | null = null;
const listeners = new Set<() => void>();

function load(): Progress {
  try {
    const s = localStorage.getItem(KEY);
    if (s) return { ...DEFAULT, ...JSON.parse(s) };
  } catch {}
  return DEFAULT;
}

function get(): Progress {
  if (state === null) state = typeof window === 'undefined' ? DEFAULT : load();
  return state;
}

function set(next: Progress) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

export function update(fn: (p: Progress) => Progress) {
  set(fn(get()));
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = load();
      l();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener('storage', onStorage);
  };
};

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, get, () => DEFAULT);
}

/** True once the client store is readable (avoids flashing default state). */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export const XP = { firstTry: 10, retry: 0, lessonBonus: 20, review: 5 };

export function startCareer() {
  update((p) => ({ ...p, started: true }));
}

export function finishLesson(lessonId: string, score: number, xp: number, missed: string[]) {
  const today = todayKey();
  update((p) => {
    const prev = p.completed[lessonId];
    const review = { ...p.review };
    for (const q of missed) review[q] = { box: 0, due: today };
    return {
      ...p,
      xp: p.xp + xp,
      completed: { ...p.completed, [lessonId]: { best: Math.max(prev?.best ?? 0, score), at: today } },
      streak: { count: nextStreak(p.streak.last, p.streak.count, today), last: today },
      review,
    };
  });
}

export function reviewAnswer(qid: string, correct: boolean) {
  const today = todayKey();
  update((p) => {
    const cur = p.review[qid] ?? { box: 0, due: today };
    const review = { ...p.review };
    if (!correct) review[qid] = { box: 0, due: today };
    else if (cur.box + 1 >= INTERVALS.length) delete review[qid];
    else review[qid] = { box: cur.box + 1, due: addDays(today, INTERVALS[cur.box + 1]) };
    return { ...p, review, xp: p.xp + (correct ? XP.review : 0) };
  });
}

export function finishReview() {
  const today = todayKey();
  update((p) => ({ ...p, streak: { count: nextStreak(p.streak.last, p.streak.count, today), last: today } }));
}

export const dueReview = (p: Progress, today = todayKey()) =>
  Object.entries(p.review).filter(([, r]) => r.due <= today).map(([id]) => id);

export const liveStreak = (p: Progress) => (streakAlive(p.streak.last, todayKey()) ? p.streak.count : 0);
export const didShiftToday = (p: Progress) => p.streak.last === todayKey();

export function markRankSeen(rank: number) {
  update((p) => ({ ...p, rank }));
}
export function setDemo(demo: boolean) {
  update((p) => ({ ...p, demo }));
}
export function resetProgress() {
  set({ ...DEFAULT, started: true });
}
