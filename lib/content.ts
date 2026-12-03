import raw from '@/data/lessons.json';

export type Rank = 'intern' | 'ta' | 'ops' | 'senior' | 'junior';
export type QType = 'mc' | 'scenario' | 'tf' | 'fill';

export interface Question {
  id: string;
  type: QType;
  prompt: string;
  options?: { key: string; text: string }[];
  bank?: string[];
  answer: string;
  why: string;
  rank: Rank;
  /** Index of the key point this question tests. */
  point: number;
}

export interface Lesson {
  id: string;
  title: string;
  category: number;
  keyPoints: string[];
  rank: Rank;
  questions: Question[];
}

export const LESSONS = raw as Lesson[];

export const CATEGORY_TITLES: Record<number, string> = {
  1: 'Market structure and players',
  2: 'Desk roles and the trade lifecycle',
  3: 'General trading lingo',
  4: 'Pricing and benchmarks',
  5: 'Trader Assistant work',
  6: 'Operator workflow',
  7: 'Delivery terms and contracts',
  8: 'Documents and payment',
  9: 'Shipping and chartering',
  10: 'Quality, quantity and inspection',
  11: 'Compliance and sanctions',
  12: 'Risk basics',
  13: 'Energy markets',
  14: 'Metals markets',
  15: 'Market drivers',
  16: 'Firm profiles',
  17: 'P&L and the book',
  18: 'Trading strategies',
  19: 'Structuring deals',
};

const byId = new Map(LESSONS.map((l) => [l.id, l]));
const byQ = new Map(LESSONS.flatMap((l) => l.questions.map((q) => [q.id, q] as const)));

export const getLesson = (id: string) => byId.get(id);
export const getQuestion = (id: string) => byQ.get(id);
export const hasQuestion = (id: string) => byQ.has(id);
export const lessonOfQuestion = (qid: string) => qid.split('-q')[0];

/** A lesson is played in short parts of up to 4 key points, each saved on its own. */
export interface Part {
  index: number;
  points: number[];
  questions: Question[];
}

export function lessonParts(lesson: Lesson): Part[] {
  const n = lesson.keyPoints.length;
  const count = Math.max(1, Math.ceil(n / 4));
  const parts: Part[] = [];
  let start = 0;
  for (let k = 0; k < count; k++) {
    const size = Math.floor(n / count) + (k < n % count ? 1 : 0);
    const points = Array.from({ length: size }, (_, i) => start + i);
    parts.push({ index: k, points, questions: lesson.questions.filter((q) => points.includes(q.point)) });
    start += size;
  }
  return parts;
}

/** Questions asked right after a point: up to 2, leaving the rest for the part recap. */
export const checksFor = (qs: Question[]) => qs.slice(0, Math.min(2, Math.ceil(qs.length / 2)));
