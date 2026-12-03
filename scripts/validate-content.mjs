// Checks data/lessons.json: every question has a prompt, an answer, a reason, and valid choices.
import { readFileSync, readdirSync } from 'node:fs';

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
    if (!['intern', 'ta', 'ops', 'senior', 'junior'].includes(q.rank)) errors.push(`${q.id}: bad rank tag`);
  }
}

// Cards: one per key point, figures registered, rows present and labelled.
const extras = JSON.parse(readFileSync(new URL('../data/extras.json', import.meta.url)));
const figSrc = [new URL('../components/Figures.tsx', import.meta.url), ...readdirSync(new URL('../components/figures/', import.meta.url)).map((f) => new URL(`../components/figures/${f}`, import.meta.url))]
  .map((u) => readFileSync(u, 'utf8'))
  .join('\n');
const figures = new Set([...figSrc.matchAll(/^\s*'?([a-z0-9-]+)'?:\s*[A-Z][A-Za-z0-9_]*,?\s*$/gm)].map((m) => m[1]));
const warnings = [];
for (const l of lessons) {
  const cards = extras[l.id] ?? {};
  const npts = l.keyPoints.length;
  for (const [k, c] of Object.entries(cards)) {
    if (Number(k) >= npts) errors.push(`${l.id} card ${k}: no key point ${k}`);
    if (c.kind === 'figure' && !figures.has(c.figure)) errors.push(`${l.id} card ${k}: figure '${c.figure}' is not registered`);
    if (['math', 'table', 'example'].includes(c.kind) && !c.rows?.length) errors.push(`${l.id} card ${k}: ${c.kind} card has no rows`);
  }
  for (let i = 0; i < npts; i++) if (!cards[String(i)]) warnings.push(`${l.id}: key point ${i} has no card`);
  for (const q of l.questions) if (q.point !== undefined && (q.point < 0 || q.point >= npts)) errors.push(`${q.id}: point ${q.point} out of range`);
}
if (warnings.length) console.warn(`${warnings.length} warnings:\n` + warnings.slice(0, 20).join('\n'));

const n = lessons.reduce((s, l) => s + l.questions.length, 0);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${lessons.length} lessons, ${n} questions`);
