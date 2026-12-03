# Judge review 3: The Trader's Book (branch `junior-trader`)

Reviewer: independent judge, fresh look at the Junior Trader branch. Reviewed 2 December 2026 against the static build in `out/` at 390x844 (Playwright, touch, mobile, DPR 2).

What I did:
- Read the diff against `origin/content-sections`: the new `junior-desk` room, categories 17 to 19, the three figure files, the `junior` rank tag and the rank 4 scope text.
- Ran `tsc --noEmit`, `scripts/validate-content.mjs` and `scripts/content/check_sections.py`. All pass: 116 lessons, 1,871 questions, 307 of them new.
- Seeded a realistic rank 4 player:
  - 10 of 23 Trading Floor lessons, the whole Trader's Desk and 5 of 9 Operations Room lessons
  - 80% of the rank 3 rooms
  - offers in Chartering and Document Vault
- Checked:
  - the office, the Junior Desk room, career, profile and review
  - the promotion overlay from rank 3 to 4, and a rank 3 player tapping the locked door
  - three lessons played part by part: 17.1 and 18.3 in full, and 19.1
  - the full Junior Desk interview
  - all 20 new figures, measured for clipping and text overlap

Scripts and screenshots are in `/tmp/claude-0/-home-user/c21c206e-0f53-501c-af88-2ce628b3a198/scratchpad/judge3/`.

## Scores

- **Code: 7.5 / 10.** The change is small and tidy. The `boardroom` id is gone from every reference, the rank tag is threaded through `content.ts`, `prepare.py` and the validator, figures are registered and checked by the validator, and typecheck and validation pass. I found no console errors and no horizontal overflow on any page. Points come off for:
  - Rank 4 has no "what next" logic, so the office sends a Junior Trader back to the Trading Floor (P1-1).
  - The shared data chunk has grown again, to 817 KB, and loads on every page.
  - A few stale bits: lesson-level `rank: 'senior'` on the new lessons, and rank 5 still naming a Boardroom that no longer exists.
- **App: 7 / 10.** The new content is strong for this level:
  - The P&L explain, carry, cracks and prepay material is concrete.
  - The worked-example cards are good.
  - The figures are clean, with no clipping or overlapping labels.
  - Every lesson question fits on one screen. The lowest option bottom was 655 px of 844.

  What lets it down:
  - The rank 4 player is never pointed at the room they just unlocked.
  - The serif font draws numbers in old-style figures, so in calculation prompts "$1.0m" reads as "$1.om" and "$50m" as "$5om".
  - The Junior Desk interview talks about a promotion that does not exist.

## What holds

| Check | Result |
|---|---|
| Promotion 3 to 4 | The overlay shows "Junior Trader, Rank 4 of 5. Junior Desk: P&L, running a book...". It fits and closes correctly |
| Locked door at rank 3 | Toast "Opens at Rank 4: Junior Trader". The room page shows the lock. `/lesson/17.1/` says "This lesson is still locked" |
| Junior Desk room | 19 lessons in three category groups, unlocked in sequence. The interview is locked until all are done |
| Lesson flow (17.1, 18.3, 19.1) | Key points, cards, quick checks, misses re-queued, part 2, recap and result all work. No overflow |
| Interview | 10 questions, about 60% from the Junior Desk and the rest from earlier rooms. The result, misses and review hand-off work |
| Figures (20 new) | No clipped text and no overlapping labels. Waterfall sums (+350) and 3-2-1 crack arithmetic ($28.60) check out |
| Type safety | The `RoomId` union swap compiles everywhere. `generateStaticParams` emits `room/junior-desk` and `interview/junior-desk` |

## Prioritised fixes

### P1 (must)

**P1-1. The office "CONTINUE" card sends a Junior Trader back to the Trading Floor.**
- Where: `app/office/page.tsx` lines 46-53, and `lib/ranks.ts` line 97.
- What is wrong:
  - At rank 4, `nextRankNeeds(p)` returns `[]`, so every open room scores 2. They are then sorted in `ROOMS` order, and the first room with an unfinished lesson wins.
  - Rank 4 only needs 6 Trading Floor lessons and 75% of the rank 3 rooms, so almost every real rank 4 player has gaps in earlier rooms.
  - My seeded player saw "CONTINUE · LESSON 3.1 Long, short and flat", straight after taking the new seat.
  - The Junior Desk is the last and smallest cell on the floor plan, below the fold, with no highlight.
- Fix:
  - In `upNext`, when `needed` is empty, give a score of 0 to rooms with `unlockRank === earnedRank(p)`.
  - More generally, rank the newest unlocked room above older rooms, after half-played lessons.
  - Have the promotion overlay's "TAKE YOUR NEW SEAT" open the room the rank unlocked (`/room/junior-desk/`), or add a "Your new desk" line under it.
  - Optionally, give the Junior Desk cell the same brass "NEW" or "ENTER" label the Trading Floor has, while it is under 100%.

**P1-2. Old-style numerals make calculation prompts hard to read.**
- Where:
  - `components/QuestionPlayer.tsx` lines 167 and 299 (question h1)
  - `app/interview/[id]/InterviewView.tsx` lines 158 and 241
  - `app/lesson/[id]/LessonView.tsx` line 397
  - `components/RealWorldCard.tsx` line 28
- What is wrong:
  - Cormorant Garamond draws old-style figures by default: the zero looks like a lowercase "o", the one like a small-caps "I", and 3, 4, 5, 7 and 9 drop below the baseline.
  - On the Junior Desk interview: "Your book made $1.0m gross. It held $50m of stock..." shows as "$1.om" and "$5om". The profile shows "Due for review: o".
  - Rank 4 is the first level where most questions are arithmetic, so this now matters.
- Fix: add `font-variant-numeric: lining-nums` (Tailwind `lining-nums`) to `.font-serif`, globally in `app/globals.css`, or at least on the prompt h1, the interview bubble and the stat values. I checked that Cormorant supports `lnum`. The screenshot `lnum.png` shows default and lining side by side.

### P2 (should)

**P2-1. The Junior Desk interview promises a promotion that does not exist.**
- Where: `app/interview/[id]/InterviewView.tsx` lines 249-260.
- What is wrong: a pass says "Offers count toward promotion. See the Career Ladder". At rank 4 the Career Ladder says "The top rank for now", and `PROMOTION_RULES` has no rank 5 rule.
- Fix: when `earnedRank(p) >= TOP_RANK`, or the room's `unlockRank === TOP_RANK`, say something like "Offer recorded. The Head of Desk seat opens when the Boardroom does." Or drop the promotion sentence.

**P2-2. The Career Ladder at rank 4 shows no progress.**
- Where: `lib/ranks.ts` line 97, and `app/career/page.tsx`.
- What is wrong: the "YOU ARE HERE" card for Junior Trader has no bar and no link. Earlier ranks always show what to do next.
- Fix: return a non-promotion row at rank 4, for example `{ label: 'Junior Desk lessons', done, need: total, href: '/room/junior-desk/' }`, plus a row for the Junior Desk interview. Keep "The top rank for now" as the footnote. This also gives `upNext` in P1-1 an `href` to prefer.

**P2-3. Calculation questions reuse the worked example's exact numbers.**
- Where: data for 21 new questions. Examples:
  - 17.1-q5 uses the same 600,000 bbl, $70, $73 and $72 as the math card just shown.
  - 17.1-q11, 17.2-q4, 17.2-q7, 17.3-q4, 17.5-q2, 17.6-q4, 18.1-q17, 18.4-q12 and 18.5-q19 do the same.
- What is wrong: the learner taps "CHECK YOURSELF" straight after the card, so these test recall of a printed answer, not the method.
- Fix: in `data/sections/*.json`, change one or two inputs in each such question, and the answer and `why` with them, so the method has to be applied. Keep the card numbers for one recap question at most. Add a check in `scripts/content/check_sections.py` that warns when a question for point k shares every number of 2+ digits with card k.

**P2-4. Long calculation prompts will push interview options off screen.**
- Where: `app/interview/[id]/InterviewView.tsx` (scene height).
- What is wrong:
  - The Head of Desk scene takes about 365 CSS px.
  - In my sit, the 141-character P&L prompt put the fourth option's bottom at 833 of 844 px, with the page 29 px taller than the viewport.
  - The new bank holds prompts up to 223 characters (18.6-q17), and two over 220. Those will need a scroll to see option D.
  - Lessons have no such problem.
- Fix: during the `ask` phase, shrink the scene, for example to 45% height, or crop it to the head and shoulders when `q.prompt.length > 120`. Or cap scenario prompts at about 160 characters in `check_sections.py`.

**P2-5. The shared data chunk keeps growing.**
- Where: `out/_next/static/chunks/684-*.js`.
- What is wrong: it is now 817 KB raw and 223 KB gzip, up from 652 KB in judge2. It holds all of `data/lessons.json` (1.06 MB) and loads on the office, career, profile, review, room, lesson and interview pages. This branch added 25%.
- Fix: as before:
  - Emit a slim `data/catalog.json` (ids, titles, categories, question counts) from `prepare.py` for the office, ranks and rooms.
  - Pass the single lesson and its extras from the server `page.tsx` to `LessonView`.
  - `import()` question bodies per room for review and interviews.

**P2-6. Figure labels are still below 10 px on a phone.**
- Where: `components/figures/pnl.tsx` (16 labels), `strategy.tsx` (23) and `structuring.tsx` (20), all at `size={8}`; also the `T` default in `components/figures/kit.tsx` line 9.
- What is wrong: inside a lesson card the SVG renders at about 290 px for a 300 viewBox, so `size 8` comes out at about 8.7 px and `size 9` at about 9.8 px. Examples are the waterfall's "Flat / Spread / New" axis, the ladder's "net +100" and the box sub-labels ("deal MTM", "hedge MTM").
- Fix: set the minimum to `size={10}` in the new files. Widen the waterfall bars' spacing or shorten the labels if they collide. This is the long-open kit item, now repeated in 59 new labels.

### P3 (nice)

**P3-1. Rank 5 still names the Boardroom.** In `lib/ranks.ts` line 10, the scope is "Boardroom: strategy and risk. Coming later". The Boardroom cell was replaced on the floor plan, so the Career Ladder points to a room that is not there. The interview's room regex at `InterviewView.tsx` line 35 still lists `Boardroom` too. Reword to "Head of Desk: strategy and risk across desks. Coming later", or plan where the room will go.

**P3-2. The new lessons carry lesson-level `rank: 'senior'`.** In `data/lessons.json`, 17.1 to 19.6 have lesson `rank: 'senior'` while their questions are `junior`. The cause is that `scripts/content/add_sections.py` line 23 hardcodes `'senior'`. Nothing reads `lesson.rank` today, but it will mislead the next consumer. Use the same category-to-rank map as `prepare.py` line 50.

**P3-3. Rank 4 questions cast the player as "the TA".** 18.3-q6, 18.4-q3 and 19.1-q6 open with "You are the TA". At Junior Trader level, reframe them as "You are the junior trader" or "Your TA tells you...".

**P3-4. The office's bottom row is cramped.**
- On the floor plan the cells are 117 by 92 units, and the title and status wrap to four lines ("Junior / Desk / Rank 4 · 0% / done").
- The top line touches the cell's top border. The Document Vault and Research Library cells have the same problem.
- In `app/office/page.tsx`, use `text-lg` for room names when `box.w < 150`, and shorten the status to "R4 · 0%" or drop "done" in small cells.

**P3-5. The position-ladder figure has no values.** `pnl-position-ladder` in `components/figures/pnl.tsx` shows bars without numbers, so "net +100" for Feb cannot be checked against them. Print the kb value above or below each bar.

**P3-6. Junior Desk lessons are gated in one chain of 19.** Strategies (18.x) and structuring (19.x) stay locked until all seven P&L lessons are done. Consider opening the first lesson of each category once its previous category's first lesson is done, so a Junior Trader can choose a topic.

**P3-7. The profile "Your goal" is stale at rank 4.** At rank 4, `app/profile/page.tsx` line 46 still offers the choice "Trader Assistant / Operator / Not sure". Hide it, or relabel it as "Your track" once `earnedRank(p) >= 3`.

**P3-8. A quick check gives away the recap answer.** In 17.1 part 2, the true/false "big physical MTM moves should be mostly offset by the hedge MTM" comes right before the fill-in-the-blank "the physical MTM and the ___ MTM should largely cancel". Swap the recap fill for a different point, or reword the true/false.

**P3-9. A local debug page is in `out/`.** `app/figs/page.tsx` is excluded through `.git/info/exclude`, so it is not in the repo, but it is built into the local `out/figs/`. Make sure deploys come from a clean checkout, or remove the page after figure work.

## P1 summary

1. `app/office/page.tsx` `upNext` (lines 46-53): at rank 4 the CONTINUE card points to the Trading Floor (lesson 3.1), not the newly unlocked Junior Desk, because `nextRankNeeds` returns `[]`. Prefer the room unlocked at the current rank, and have the promotion button lead there.
2. Serif old-style numerals: "$1.0m" renders as "$1.om" and "$50m" as "$5om" in question prompts and interview bubbles. Add `font-variant-numeric: lining-nums` to `.font-serif`, or at least to the question and interview prompt elements.
