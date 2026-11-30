import raw from '@/data/lessons.json';

export type Rank = 'intern' | 'ta' | 'ops';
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
};

const byId = new Map(LESSONS.map((l) => [l.id, l]));
const byQ = new Map(LESSONS.flatMap((l) => l.questions.map((q) => [q.id, q] as const)));

export const getLesson = (id: string) => byId.get(id);
export const getQuestion = (id: string) => byQ.get(id);
export const lessonOfQuestion = (qid: string) => qid.split('-q')[0];
