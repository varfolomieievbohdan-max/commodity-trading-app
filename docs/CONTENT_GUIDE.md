# Content guide: writing a section

The Trader's Book teaches physical commodity trading (energy and metals) to people preparing for Trader Assistant (TA) and Trade Operator roles in Geneva and Houston. Learners are bright graduates, not yet in the industry. Depth: **what it means and why it matters on a desk**. No agriculture, coal, iron ore, battery or precious metals.

## Files
- One JSON file per section in `data/sections/<name>.json`: `{ "lessons": [ ... ] }`. See `docs/section-example.json`.
- Optional figures in `components/figures/<group>.tsx`, registered in that file's `FIGURES_<GROUP>` map. Only edit your own group file.
- Check with `python3 scripts/content/check_sections.py data/sections/<name>.json` until it shows no ERROR and no warnings.
- Do not edit any other file.

## A lesson
```
{ "id": "9.1", "title": "Ships and sizes", "category": 9,
  "keyPoints": [ ... 4 to 6 strings ... ],
  "cards": { "0": {card}, "1": {card}, ... one per key point ... },
  "questions": [ ... 15 to 17 ... ] }
```
- Ids: `<category>.<n>`, titles 2 to 6 words in sentence case.
- **Key points**: one or two short sentences each, plain English, about 20 to 45 words. Put the 1 to 3 terms to remember in `**bold**`. Each point must say what something is AND why it matters to a TA or operator.
- Each lesson takes about 5 to 10 minutes. Order points from basic to applied.

## Cards (one per key point, the "real-world" companion)
Kinds:
- `figure`: `{kind, figure, title, body}`, a line drawing (see below). Use where a picture explains better than words: flows, timelines, maps, layouts, comparisons.
- `case`: `{kind, title, body, source}`, a real event with year, names and numbers. Must be true and checkable.
- `number`: `{kind, value, title, body, source}`, one striking real figure (e.g. "≈ 20%", "2 million b/d").
- `table`: `{kind, title, rows: [[a, b], ...], body}`, 3 to 5 rows of who/what.
- `example`: `{kind, title, rows, body}`, an illustrative desk example (say "Illustrative." in body).
- `math`: `{kind, title, rows, body}`, a worked calculation, line by line, ending in the result.
Rules: mix kinds within a lesson; at least 1 `figure` and at least 1 `case` or `number` per lesson; bodies 1 to 3 sentences; `source` names the publisher and year (e.g. "EIA, 2025"). Real facts must be **verified by web search**, and current as of late 2026.

## Questions (15 to 17 per lesson)
Mix per lesson: about 6 `mc`, 4 `scenario`, 4 `tf`, 2 `fill`. Cover every key point at least twice.
- `mc` / `scenario`: exactly 4 options; write the right answer first with key "A" (the app shuffles). `scenario` puts the learner on the desk: "You are the operator... What do you do?"
- **Wrong options must be believable**: drawn from neighbouring concepts, same length and grammar as the right answer, no jokes or obviously silly choices, no "all of the above". The right answer must not be the longest option more than about a third of the time.
- `tf`: `answer` "True" or "False"; keep about half False. False statements are plausible misconceptions, not nonsense.
- `fill`: prompt with `____`; `bank` = exactly 4 single words or short terms including the answer.
- `why`: one or two sentences that teach, not just repeat the answer.
- Exactly one defensible right answer. Avoid trick wording. Numbers in maths questions must be checked.

## Style
Short sentences. British spelling is fine. No em dashes. Define a term before using it. Prefer desk language ("the trader", "Ops", "the counterparty"). Mention Geneva vs Houston only where it matters.

## Figures (optional, React + SVG)
In `components/figures/<group>.tsx`:
```tsx
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';
function ShipSizes() {
  return (
    <svg viewBox="0 0 300 110">
      <T x={150} y={14} fill={C}>Title-ish label</T>
      <Box x={10} y={30} w={80} h={30} label="VLCC" sub="2 mb" hi />
      <Arrow x1={92} y1={45} x2={130} y2={45} />
    </svg>
  );
}
export const FIGURES_SHIP: Record<string, () => React.ReactElement> = { 'ship-sizes': ShipSizes };
```
Kit: colours `B` brass (the key thing), `C` cream (things), `M` muted text, `D` dim lines, `R` red (risk); `T` text (x, y, size, fill, anchor), `Box`, `Arrow`, `Curve` (polyline). viewBox width 300, height 80 to 140. Labels at size 8 to 10, never overlapping, never outside the viewBox. Figure names are kebab-case and unique across the app (prefix with your section, e.g. `ship-sizes`).
