import { ROOMS, roomLessons, type RoomId } from './rooms';
import type { Progress } from './progress';

export const RANKS = [
  { n: 1, title: 'Analyst Intern', short: 'Intern', scope: 'Trading Floor: markets, players, lingo, pricing' },
  { n: 2, title: 'Trader Assistant or Operator', short: 'TA / Operator', scope: "Both tracks open: Trader's Desk and Operations Room" },
  { n: 3, title: 'Senior TA or Operator', short: 'Senior', scope: 'Chartering, Legal Suite, Document Vault' },
  { n: 4, title: 'Junior Trader', short: 'Junior Trader', scope: 'Unlocks the map: run a cargo from your own seat' },
  { n: 5, title: 'Head of Desk', short: 'Head of Desk', scope: 'Boardroom: firms, strategy, risk' },
];

export const PROMOTION_RULES = {
  toRank2: { room: 'trading-floor' as RoomId, lessons: 6 },
  toRank3: { rooms: ['traders-desk', 'operations-room'] as RoomId[], share: 0.5 },
};

export function roomShare(p: Progress, id: RoomId) {
  const room = ROOMS.find((r) => r.id === id)!;
  const ls = roomLessons(room);
  if (!ls.length) return { done: 0, total: 0, share: 0 };
  const done = ls.filter((l) => p.completed[l.id]).length;
  return { done, total: ls.length, share: done / ls.length };
}

/** Earned rank from completed lessons (max 3 until rank 4 content exists). */
export function earnedRank(p: Progress): number {
  const r2 = roomShare(p, PROMOTION_RULES.toRank2.room).done >= PROMOTION_RULES.toRank2.lessons;
  if (!r2) return 1;
  const r3 = PROMOTION_RULES.toRank3.rooms.every((id) => roomShare(p, id).share >= PROMOTION_RULES.toRank3.share);
  return r3 ? 3 : 2;
}

/** Rank used for opening doors. Demo mode opens everything that has content. */
export const accessRank = (p: Progress) => (p.demo ? 5 : earnedRank(p));

/** What is still needed for the next rank, as progress rows. */
export function nextRankNeeds(p: Progress) {
  const rank = earnedRank(p);
  if (rank === 1) {
    const s = roomShare(p, 'trading-floor');
    const need = Math.min(s.total, PROMOTION_RULES.toRank2.lessons);
    return [{ label: 'Trading Floor lessons', done: Math.min(s.done, need), need }];
  }
  if (rank === 2) {
    return PROMOTION_RULES.toRank3.rooms.map((id) => {
      const s = roomShare(p, id);
      const need = Math.ceil(s.total * PROMOTION_RULES.toRank3.share);
      return { label: `${ROOMS.find((r) => r.id === id)!.name} lessons`, done: Math.min(s.done, need), need };
    });
  }
  return [];
}
