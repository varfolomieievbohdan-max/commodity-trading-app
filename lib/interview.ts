import { LESSONS, type Lesson, type Question } from './content';
import type { Progress } from './progress';
import { ROOMS, roomLessons, type Room } from './rooms';

export const INTERVIEW_LENGTH = 10;
export const PASS = 0.8;
export const SECOND_ROUND = 0.6;

/** After a sit below the pass mark, the next sit opens the following day (time to clear the misses in review). */
export const canSitToday = (p: Progress, room: Room, today: string) => {
  const r = p.interviews[room.id];
  return p.demo || !r || r.at < today || (r.last ?? r.best) >= PASS;
};

/** The interview opens once every lesson in the room is done (or in demo mode). */
export const interviewOpen = (p: Progress, room: Room) =>
  roomLessons(room).length > 0 && (p.demo || roomLessons(room).every((l) => p.completed[l.id]));

/** Lessons the interviewer may ask about: everything finished so far, always including this room. */
export function coveredLessons(p: Progress, room: Room): Lesson[] {
  const here = roomLessons(room);
  const upto = ROOMS.slice(0, ROOMS.findIndex((r) => r.id === room.id) + 1).flatMap((r) => roomLessons(r));
  const done = LESSONS.filter((l) => p.completed[l.id]);
  const pool = p.demo ? upto : done;
  return [...new Map([...here, ...pool].map((l) => [l.id, l])).values()];
}

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** About 60% from this room, the rest from earlier lessons, at most one question per lesson until lessons run out. */
export function pickInterview(p: Progress, room: Room, n = INTERVIEW_LENGTH): Question[] {
  const here = new Set(roomLessons(room).map((l) => l.id));
  const lessons = coveredLessons(p, room);
  const mine = shuffle(lessons.filter((l) => here.has(l.id)));
  const earlier = shuffle(lessons.filter((l) => !here.has(l.id)));
  const wantEarlier = earlier.length ? Math.min(Math.round(n * 0.4), earlier.length) : 0;
  const order = [...earlier.slice(0, wantEarlier), ...mine];
  const picked: Question[] = [];
  const used = new Set<string>();
  for (let round = 0; picked.length < n && round < 6; round++) {
    for (const l of order) {
      if (picked.length >= n) break;
      const q = shuffle(l.questions).find((x) => !used.has(x.id));
      if (q) {
        picked.push(q);
        used.add(q.id);
      }
    }
  }
  return shuffle(picked);
}

const RIGHT = ['Good.', 'Exactly right.', "That's what I want to hear.", 'Correct.', 'Spot on.'];
const WRONG = ['Not quite.', 'Hmm. Not how we do it here.', 'No, though it is a common mistake.', "That would cost us money."];
export const reaction = (ok: boolean) => (ok ? RIGHT : WRONG)[Math.floor(Math.random() * (ok ? RIGHT : WRONG).length)];

export function verdict(score: number) {
  if (score >= PASS) return { stamp: '合', title: "We'd like to make you an offer.", line: 'You know this material well enough to be useful on day one.' };
  if (score >= SECOND_ROUND) return { stamp: '再', title: "Let's have you back for a second round.", line: 'Solid, with a few gaps. Review the topics below and come back.' };
  return { stamp: '否', title: 'Not yet.', line: 'Go back through the topics below, then sit the interview again.' };
}
