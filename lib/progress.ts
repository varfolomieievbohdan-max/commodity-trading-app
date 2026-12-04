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
  /** Lessons in progress: parts done so far and the running first-try score. */
  parts: Record<string, { done: number; right: number; total: number; xp?: number }>;
  /** Best interview score per room (0-1). */
  interviews: Record<string, { best: number; at: string; last?: number }>;
  rank: number; // last rank the player has been shown (for promotion moments)
  /** Has the player seen "how a shift works" (shown before the first lesson)? */
  introSeen: boolean;
  demo: boolean;
  /** Longest run of correct answers in a row, ever. */
  bestRun: number;
  /** Answer sounds on or off. */
  sound: boolean;
}

const KEY = 'traders-book-progress-v1';
const DEFAULT: Progress = {
  v: 1, started: false, xp: 0, completed: {}, streak: { count: 0, last: null }, review: {}, parts: {}, interviews: {}, rank: 1, introSeen: false, demo: false, bestRun: 0, sound: true,
};

let state: Progress | null = null;
const listeners = new Set<() => void>();

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const isDay = (x: unknown): x is string => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x);
const num = (x: unknown, d: number) => (typeof x === 'number' && Number.isFinite(x) ? x : d);

/** Keep only the entries of a saved record that pass `ok`, so one bad field never crashes the app. */
function pick<T>(x: unknown, ok: (v: Record<string, unknown>) => boolean): Record<string, T> {
  if (!isObj(x)) return {};
  return Object.fromEntries(Object.entries(x).filter(([, v]) => isObj(v) && ok(v))) as Record<string, T>;
}

/** Read saved progress field by field, falling back to defaults for anything malformed. */
export function sanitize(raw: unknown): Progress {
  if (!isObj(raw)) return DEFAULT;
  const st = isObj(raw.streak) ? raw.streak : {};
  return {
    v: 1,
    started: raw.started === true,
    xp: Math.max(0, num(raw.xp, 0)),
    completed: pick(raw.completed, (v) => typeof v.best === 'number'),
    streak: { count: Math.max(0, num(st.count, 0)), last: isDay(st.last) ? st.last : null },
    review: pick(raw.review, (v) => typeof v.box === 'number' && isDay(v.due)),
    parts: pick(raw.parts, (v) => typeof v.done === 'number' && typeof v.right === 'number' && typeof v.total === 'number'),
    interviews: pick(raw.interviews, (v) => typeof v.best === 'number'),
    rank: Math.min(4, Math.max(1, num(raw.rank, 1))),
    introSeen: raw.introSeen === true,
    demo: raw.demo === true,
    bestRun: Math.max(0, num(raw.bestRun, 0)),
    sound: raw.sound !== false,
  };
}

function load(): Progress {
  try {
    const s = localStorage.getItem(KEY);
    if (s) return sanitize(JSON.parse(s));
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
export function markIntroSeen() {
  update((p) => ({ ...p, introSeen: true }));
}

/** About one in three right answers comes back after a week as a spot check; the rest leave review. Stable per question. */
function spotCheck(qid: string) {
  let h = 0;
  for (let i = 0; i < qid.length; i++) h = (h * 31 + qid.charCodeAt(i)) | 0;
  return Math.abs(h) % 3 === 0;
}

/**
 * Save one part of a lesson. Misses go into spaced review for today; about a third of first-try rights
 * come back after a week. Finishing the last part completes the lesson.
 */
export function finishPart(lessonId: string, partIndex: number, partCount: number, firstTry: Record<string, boolean>, xp: number) {
  const today = todayKey();
  update((p) => {
    const review = { ...p.review };
    for (const [q, ok] of Object.entries(firstTry)) {
      if (!ok) review[q] = { box: 0, due: today };
      else if (!review[q] && spotCheck(q)) review[q] = { box: 3, due: addDays(today, INTERVALS[3]) };
    }
    const right = Object.values(firstTry).filter(Boolean).length;
    const total = Object.keys(firstTry).length;
    const zero = { done: 0, right: 0, total: 0, xp: 0 };
    const acc = partIndex > 0 ? p.parts[lessonId] ?? zero : zero;
    const run = { done: partIndex + 1, right: acc.right + right, total: acc.total + total, xp: (acc.xp ?? 0) + xp };
    const parts = { ...p.parts };
    let completed = p.completed;
    if (run.done >= partCount) {
      delete parts[lessonId];
      const prev = p.completed[lessonId];
      completed = { ...p.completed, [lessonId]: { best: Math.max(prev?.best ?? 0, run.total ? run.right / run.total : 0), at: today } };
    } else parts[lessonId] = run;
    return {
      ...p,
      xp: p.xp + xp,
      completed,
      parts,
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

/** An interview miss goes into review for today; right answers leave the review schedule alone. No XP here. */
export function markMissed(qid: string) {
  if (get().demo) return; // demo sits are for show and leave no trace
  const today = todayKey();
  update((p) => ({ ...p, review: { ...p.review, [qid]: { box: 0, due: today } } }));
}

/**
 * Record an interview. XP is paid only for improving on your best, so re-sits cannot farm it.
 * Returns the XP actually paid.
 */
export function finishInterview(roomId: string, score: number, xpFor: (score: number) => number): number {
  if (get().demo) return 0; // demo sits never count toward real progress or promotion
  const today = todayKey();
  const prevBest = get().interviews[roomId]?.best;
  const paid = prevBest === undefined ? xpFor(score) : score > prevBest ? Math.max(0, xpFor(score) - xpFor(prevBest)) : 0;
  update((p) => {
    const interviews = { ...p.interviews, [roomId]: { best: Math.max(prevBest ?? 0, score), at: today, last: score } };
    return { ...p, interviews, xp: p.xp + paid, streak: { count: nextStreak(p.streak.last, p.streak.count, today), last: today } };
  });
  return paid;
}

export function finishReview() {
  const today = todayKey();
  update((p) => ({ ...p, streak: { count: nextStreak(p.streak.last, p.streak.count, today), last: today } }));
}

/**
 * Question ids due for review, weakest first (lowest box, then oldest due date).
 * Pass `known` to drop ids that no longer exist in the content.
 */
export const dueReview = (p: Progress, known?: (id: string) => boolean, today = todayKey()) =>
  Object.entries(p.review)
    .filter(([id, r]) => r.due <= today && (!known || known(id)))
    .sort(([, a], [, b]) => a.box - b.box || a.due.localeCompare(b.due))
    .map(([id]) => id);

export const liveStreak = (p: Progress) => (streakAlive(p.streak.last, todayKey()) ? p.streak.count : 0);
export const didShiftToday = (p: Progress) => p.streak.last === todayKey();

export function markRankSeen(rank: number) {
  update((p) => ({ ...p, rank }));
}
export function setSound(sound: boolean) {
  update((p) => ({ ...p, sound }));
}
/** Remember the longest run of right answers. Demo play counts too: it is the same questions. */
export function noteRun(run: number) {
  if (run > get().bestRun) update((p) => ({ ...p, bestRun: run }));
}
/** Pay streak-milestone XP earned in a review session. */
export function addXp(n: number) {
  if (n > 0) update((p) => ({ ...p, xp: p.xp + n }));
}
export function setDemo(demo: boolean) {
  update((p) => ({ ...p, demo }));
}
export function resetProgress() {
  set({ ...DEFAULT, started: true });
}
