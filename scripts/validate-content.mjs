// Checks data/lessons.json: every question has a prompt, an answer, a reason, and valid choices.
import { readFileSync } from 'node:fs';

const lessons = JSON.parse(readFileSync(new URL('../data/lessons.json', import.meta.url)));
const errors = [];
const ids = new Set();
for (const l of lessons) {
  if (!l.id || !l.title || !l.keyPoints?.length) errors.push(`${l.id}: missing title or key points`);
  for (const q of l.questions) {
    if (ids.has(q.id)) errors.push(`${q.id}: duplicate id`);
    ids.add(q.id);
    if (!q.prompt || !q.why || !q.answer) errors.push(`${q.id}: missing prompt, answer or why`);
    if (q.type === 'mc' || q.type === 'scenario') {
      const keys = (q.options ?? []).map((o) => o.key);
      if (keys.length < 2 || !keys.includes(q.answer)) errors.push(`${q.id}: answer not among options`);
    } else if (q.type === 'tf') {
      if (!['True', 'False'].includes(q.answer)) errors.push(`${q.id}: T/F answer must be True or False`);
    } else if (q.type === 'fill') {
      if (!/_{3,}/.test(q.prompt)) errors.push(`${q.id}: fill prompt has no blank`);
      if (!q.bank?.includes(q.answer) || q.bank.length < 3) errors.push(`${q.id}: word bank must hold the answer`);
    } else errors.push(`${q.id}: unknown type ${q.type}`);
    if (!['intern', 'ta', 'ops', 'senior'].includes(q.rank)) errors.push(`${q.id}: bad rank tag`);
  }
}
const n = lessons.reduce((s, l) => s + l.questions.length, 0);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${lessons.length} lessons, ${n} questions`);
