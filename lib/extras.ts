import raw from '@/data/extras.json';

export type Extra =
  | { kind: 'figure'; figure: string; title: string; body: string; source?: string }
  | { kind: 'case'; title: string; body: string; source?: string }
  | { kind: 'number'; value: string; title: string; body: string; source?: string }
  | { kind: 'math'; title: string; rows: [string, string][]; body: string; source?: string }
  | { kind: 'example'; title: string; rows: [string, string][]; body: string; source?: string }
  | { kind: 'table'; title: string; rows: [string, string][]; body: string; source?: string };

const data = raw as unknown as Record<string, Record<string, Extra>>;

/** The real-world card that goes with key point `i` of a lesson, if there is one. */
export const extraFor = (lessonId: string, i: number): Extra | undefined => data[lessonId]?.[String(i)];
