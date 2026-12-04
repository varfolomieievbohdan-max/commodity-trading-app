'use client';

import { useSyncExternalStore } from 'react';

/**
 * The hit streak: correct answers in a row. It lives for the browser tab session, so it carries across
 * the quick checks and recap of a lesson, across parts and into the next lesson, and breaks on any miss.
 * Milestones pay a small XP bonus, held here until the part (or review) is saved.
 */

export const MILESTONES = [5, 10, 20] as const;

/** Bonus XP for reaching a run length: 5, 10, 20, then every further 10. */
export function milestoneBonus(n: number): number {
  if (n === 5) return 5;
  if (n === 10) return 10;
  if (n === 20) return 25;
  if (n > 20 && n % 10 === 0) return 15;
  return 0;
}
export const isMilestone = (n: number) => milestoneBonus(n) > 0;

/** The next run length that pays a bonus, for the meter. */
export function nextMilestone(n: number): { from: number; to: number } {
  const all = [0, 5, 10, 20];
  for (let i = 1; i < all.length; i++) if (n < all[i]) return { from: all[i - 1], to: all[i] };
  const from = Math.floor(n / 10) * 10;
  return { from, to: from + 10 };
}

interface ComboState {
  run: number;
  /** Longest run since the last reset of `sessionBest` (a lesson part or a review session). */
  sessionBest: number;
  bonus: number;
}

const KEY = 'traders-book-combo';
let state: ComboState | null = null;
const listeners = new Set<() => void>();
const ZERO: ComboState = { run: 0, sessionBest: 0, bonus: 0 };

function get(): ComboState {
  if (state) return state;
  if (typeof window === 'undefined') return ZERO;
  try {
    const raw = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    if (raw && typeof raw.run === 'number') state = { run: Math.max(0, raw.run), sessionBest: 0, bonus: 0 };
  } catch {}
  return (state ??= { ...ZERO });
}

function set(next: ComboState) {
  state = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ run: next.run }));
  } catch {}
  listeners.forEach((l) => l());
}

/** Record an answer. Returns the new run length and any milestone bonus it earned. */
export function hit(correct: boolean, payBonus: boolean): { run: number; broke: number; bonus: number } {
  const s = get();
  if (!correct) {
    set({ ...s, run: 0 });
    return { run: 0, broke: s.run, bonus: 0 };
  }
  const run = s.run + 1;
  const bonus = payBonus ? milestoneBonus(run) : 0;
  set({ run, sessionBest: Math.max(s.sessionBest, run), bonus: s.bonus + bonus });
  return { run, broke: 0, bonus };
}

/** Hand over the bonus XP earned since the last call (and start counting the next session's best run). */
export function takeBonus(): { bonus: number; best: number } {
  const s = get();
  set({ ...s, bonus: 0, sessionBest: 0 });
  return { bonus: s.bonus, best: s.sessionBest };
}

/** Throw away an unsaved bonus, e.g. when a part is left half way. */
export function dropBonus() {
  const s = get();
  if (s.bonus || s.sessionBest) set({ ...s, bonus: 0, sessionBest: 0 });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useCombo(): ComboState {
  return useSyncExternalStore(subscribe, get, () => ZERO);
}
