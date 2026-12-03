import { ROOMS, roomLessons, type RoomId } from './rooms';
import { PASS } from './interview';
import type { Progress } from './progress';

export const RANKS = [
  { n: 1, title: 'Analyst Intern', short: 'Intern', scope: 'Trading Floor: markets, players, lingo, pricing' },
  { n: 2, title: 'Trader Assistant or Operator', short: 'TA / Operator', scope: "Both tracks open: Trader's Desk and Operations Room" },
  { n: 3, title: 'Senior TA or Operator', short: 'Senior', scope: 'Chartering, Legal Suite, Document Vault, Research Library' },
  { n: 4, title: 'Junior Trader', short: 'Junior Trader', scope: 'Junior Desk: P&L, running a book, strategies and structuring. The map, where you run cargoes yourself, is being built' },
  { n: 5, title: 'Head of Desk', short: 'Head of Desk', scope: 'Running the whole desk: strategy, people and risk. Coming later' },
];

export const PROMOTION_RULES = {
  toRank2: { room: 'trading-floor' as RoomId, lessons: 6 },
  toRank3: { rooms: ['traders-desk', 'operations-room'] as RoomId[], share: 0.5, offers: 1 },
  toRank4: { rooms: ['chartering', 'legal-suite', 'document-vault', 'research-library'] as RoomId[], share: 0.75, offers: 2 },
};

/** Highest rank that can be earned today. Rank 5 (Head of Desk) waits for its content. */
export const TOP_RANK = 4;

export function roomShare(p: Progress, id: RoomId) {
  const room = ROOMS.find((r) => r.id === id)!;
  const ls = roomLessons(room);
  if (!ls.length) return { done: 0, total: 0, share: 0 };
  const done = ls.filter((l) => p.completed[l.id]).length;
  return { done, total: ls.length, share: done / ls.length };
}

/** An interview "offer" is a best score at or above the pass mark. */
export const offers = (p: Progress, rooms?: RoomId[]) =>
  Object.entries(p.interviews).filter(([id, v]) => v.best >= PASS && (!rooms || rooms.includes(id as RoomId))).length;

function lessonsIn(p: Progress, rooms: RoomId[]) {
  const s = rooms.map((id) => roomShare(p, id));
  return { done: s.reduce((a, b) => a + b.done, 0), total: s.reduce((a, b) => a + b.total, 0) };
}

function computedRank(p: Progress): number {
  const R = PROMOTION_RULES;
  if (roomShare(p, R.toRank2.room).done < R.toRank2.lessons) return 1;
  const r3 = R.toRank3.rooms.every((id) => roomShare(p, id).share >= R.toRank3.share) && offers(p) >= R.toRank3.offers;
  if (!r3) return 2;
  const l = lessonsIn(p, R.toRank4.rooms);
  const r4 = l.total > 0 && l.done / l.total >= R.toRank4.share && offers(p, R.toRank4.rooms) >= R.toRank4.offers;
  return r4 ? 4 : 3;
}

/**
 * Earned rank. Promotions are never taken back: a rank already shown to the player
 * (earned under older, easier rules) is kept.
 */
export function earnedRank(p: Progress): number {
  return Math.min(TOP_RANK, Math.max(computedRank(p), p.demo ? 1 : p.rank));
}

/** Rank used for opening doors. Demo mode opens everything that has content. */
export const accessRank = (p: Progress) => (p.demo ? 5 : earnedRank(p));

export interface Need {
  label: string;
  done: number;
  need: number;
  /** Where to go to make progress on this row. */
  href?: string;
  /** One line on how to earn it. */
  hint?: string;
}

/** What is still needed for the next rank, as progress rows. */
export function nextRankNeeds(p: Progress): Need[] {
  const rank = earnedRank(p);
  const R = PROMOTION_RULES;
  if (rank === 1) {
    const s = roomShare(p, 'trading-floor');
    const need = Math.min(s.total, R.toRank2.lessons);
    return [{ label: 'Trading Floor lessons', done: Math.min(s.done, need), need, href: '/room/trading-floor/' }];
  }
  if (rank === 2) {
    return [
      ...R.toRank3.rooms.map((id) => {
        const s = roomShare(p, id);
        const need = Math.ceil(s.total * R.toRank3.share);
        return { label: `${ROOMS.find((r) => r.id === id)!.name} lessons`, done: Math.min(s.done, need), need, href: `/room/${id}/` };
      }),
      { label: 'Interview offers', done: Math.min(offers(p), R.toRank3.offers), need: R.toRank3.offers, hint: "Finish a room, then score 80% or more in the Head of Desk's interview. Quickest: the Trader's Desk (6 lessons)." },
    ];
  }
  if (rank === 3) {
    const l = lessonsIn(p, R.toRank4.rooms);
    const need = Math.ceil(l.total * R.toRank4.share);
    return [
      { label: 'Rank 3 lessons', done: Math.min(l.done, need), need, hint: `Across the four rooms: ${R.toRank4.rooms.map((id) => { const s = roomShare(p, id); return `${ROOMS.find((r) => r.id === id)!.name} ${s.done}/${s.total}`; }).join(', ')}.` },
      { label: 'Rank 3 interview offers', done: Math.min(offers(p, R.toRank4.rooms), R.toRank4.offers), need: R.toRank4.offers, hint: 'Score 80% or more in the interviews of two rank 3 rooms.' },
    ];
  }
  const s = roomShare(p, 'junior-desk');
  return s.total ? [{ label: 'Junior Desk lessons', done: s.done, need: s.total, href: '/room/junior-desk/', hint: 'Rank 5, Head of Desk, is coming later. Until then, master your book here.' }] : [];
}
