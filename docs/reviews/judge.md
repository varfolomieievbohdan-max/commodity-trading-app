# Judge review: The Trader's Book

Reviewer: senior product engineer / UX, first look at the app. Reviewed 2 December 2026 against the static build in `out/` at a 390x844 phone viewport (Playwright), as a fresh user and in demo mode. I played full parts of 9.2, 14.7 and 13.9, ran a review session and sat the Chartering interview. I also tested edge cases: orphaned review ids, corrupt storage and keyboard tabbing.

## Scores

- **Code: 6.5 / 10.** The code is small, readable and consistent. The store (`useSyncExternalStore`) is clean, and there is little dead code. Points come off for: two reproducible crashes from localStorage state, interview XP and scheduling bugs, question ids that change when content is edited, a fragile heuristic that maps questions to key points, the whole question bank shipped on every route, and validation that the build never runs.
- **App: 7 / 10.** The art direction is strong and consistent. The lesson flow (point, real-world card, quick check, recap) works well, and the new rank 3 content reads well. The interview scene is charming. Points come off for: progression that stops paying out after about 14 lessons, an interview that has no consequence, figure text that is too small at phone width, long cards that run under the button bar without saying so, no onboarding, and a one-tap "demo mode" that skips the whole game.

## What works

- The lesson rhythm (read, check 1-2 questions, recap, save the part) suits a phone. Sticky buttons keep the next action in reach. Options are reshuffled on every view. Keyboard shortcuts work.
- The content is high quality and well balanced. Over 1,559 questions: True/False is exactly 203/203, A-D answer keys are spread evenly, there are no duplicate prompts, every key point has a card, and `validate-content.mjs` and `check_sections.py` both pass.
- There is no horizontal overflow on any page I tested, and no console errors in normal play.

## Prioritised improvements

1. **[bug] Review crashes when any review id no longer exists (S).** Repro: set `review: {"9.2-q99": {box:0,due:"2026-01-01"}}`, open /review/ and tap START REVIEW. The page shows "Application error: Cannot read properties of undefined (reading 'id')". `app/review/page.tsx` builds `due.slice(0,15).map(getQuestion).filter(Boolean)`, which can be empty, and `components/QuestionPlayer.tsx` does `byId.get(queue[pos])!` on an empty queue. The fix:
   - Prune unknown ids in `lib/progress.ts` `load()` by checking each against `getQuestion`.
   - Filter `dueReview()` by the same check, so the counts and the nav badge agree.
   - Return `null` and call `onFinish` in `QuestionPlayer` when `questions.length === 0`.
2. **[code] Question ids are positional and will orphan or mislabel saved progress on the next content edit (M).** `scripts/content/prepare.py` assigns `id = f"{lesson}-q{len+1}"` in file order. Inserting or removing one question in `data/sections/*.json` or `data/more/*.json` shifts every later id. Review boxes then point at different questions, and `data/fixes/*.json` (keyed by id; `tf.json` rewrites the prompt and forces `answer: False`) would silently apply to the wrong question. Both expert reviews already ask for questions to be replaced. The fix:
   - Give every section question a permanent `id` field (for example a short slug or hash written once) and have prepare.py keep it.
   - Fail the build if an id disappears without an entry in a `data/retired-ids.json` map, which `load()` uses to migrate review entries.
3. **[bug] A malformed saved state crashes every page, and there is no error boundary (S).** Repro: storage `{"v":1,"started":true,"review":null,"streak":null}` makes /office/ crash with "Cannot read properties of null (reading 'last')". `load()` in `lib/progress.ts` spreads the parsed JSON over `DEFAULT` with no checks. The fix:
   - Validate each field: objects are objects, `streak.count` is a number, `review` entries have a numeric `box` and a `YYYY-MM-DD` `due`. Fall back per field.
   - Add `app/error.tsx` and `app/global-error.tsx` with a "Repair my book" button that re-saves the cleaned state.
4. **[bug] The interview double-counts XP and corrupts the review schedule (S).**
   - In `app/interview/[id]/InterviewView.tsx` `answer()`, `reviewAnswer(q.id, ok)` already adds +5 XP per right answer. `next()` then adds `right * XP.review` again through `finishInterview`. In my run, 7/10 gave +70 XP instead of +35.
   - `reviewAnswer` also adds every correctly answered question that is not in the pile at box 1 (due tomorrow). It advances due-in-future items early and deletes box-4 items as "mastered" outside their schedule. My interview grew the pile from 32 to 42 with mostly correct answers.
   - Unlimited re-sits farm about 80 XP each time.

   The fix:
   - Add `markMissed(qid)` in `lib/progress.ts` (box 0, due today, no XP) and call it only when the answer is wrong.
   - Use `PASS` instead of the literal `0.8` in `next()`.
   - Pay the interview XP only on a new best score.
5. **[bug] The heuristic that tags questions to key points asks things before they are taught (M).** `prepare.py` assigns `point` by word overlap, and ties fall to point 0. In 9.2 Part 1, the recap asks 9.2-q6 (TCE) and 9.2-q10 (freight on the arb), which are taught in KP4/KP5 in Part 2. It also asks 9.2-q13 (owner pays waiting beyond laytime), which no 9.2 point covers. 14.7-q3 (TAPO) sits on point 0, and 12 key points have no question at all: 1.2:1, 4.4:1, 5.3:1, 5.6:2, 5.6:3, 6.4a:0, 6.5:4, 6.5:5, 6.5:10, 11.4:4, 11.7:3, 16.1:4. The fix:
   - Add a required `point` to each question in the section format (`docs/CONTENT_GUIDE.md`, `scripts/content/check_sections.py`). Authors know it.
   - Have `prepare.py` use the declared point and fall back to the heuristic only for legacy categories 1-8. Print every fallback whose best score is 0.
   - Have `validate-content.mjs` fail when a point has no question.
6. **[perf] The whole question bank loads on every route (L).**
   - `lib/content.ts` imports `data/lessons.json`. It ends up in shared chunk `170-*.js` (664 KB raw, 181 KB gzip), loaded by /office, /review, /career, /profile, every room and every interview. That makes about 377 KB gzip of JS before the office map draws.
   - The lesson route adds a 283 KB chunk (94 KB gzip) holding `data/extras.json` and every figure.
   - Every page also server-renders an empty `<main>` until it hydrates.

   The fix:
   - In `app/lesson/[id]/page.tsx` (a server component), pass `lesson` and `extras[id]` as props to `LessonView`.
   - Have `prepare.py` emit a slim `data/catalog.json` (id, title, category, question count, part count) for rooms, ranks and the office.
   - Load question bodies for review and interview per category with `import()` or from `public/q/<cat>.json`.
   - Split `components/Figures.tsx` with `next/dynamic` per domain file (`figures/ship.tsx` and so on).
7. **[ux] Progression runs out after 14 lessons, and the interview counts for nothing (M).**
   - Rank 3 needs 6 Trading Floor lessons plus 3/6 Trader's Desk and 5/9 Operations Room lessons. It then opens 4 rooms holding 59 of the 97 lessons (61%) with no further milestone.
   - Ranks 4 and 5 have no content but sit on the ladder.
   - The interview "offer" (合) changes nothing.

   The fix, in `lib/ranks.ts`:
   - Require an interview offer (best ≥ `PASS`) for promotion: the Trading Floor interview for rank 2, and one track-room interview for rank 3.
   - Make rank 4 earnable now: offers in two rank 3 rooms plus 75% of rank 3 lessons.
   - Hide the Boardroom and rank 5 (`app/office/page.tsx`, `app/career/page.tsx`) until they have lessons.
   - Fix `RANKS[2].scope` to include the Research Library.
8. **[ux] The interview hides the question once you answer it, and has a grammar slip (S).** In `InterviewView.tsx` the bubble switches to `${line} ${q.why}`, so the "why" is read without the question. Keep `promptText(q)` as a muted first line when `picked !== null`. The locked intro says "every lesson in the Chartering": use `room.name` without "the", or add an `article` field to `lib/rooms.ts`.
9. **[ux] Demo mode is a one-tap bypass of the whole game (S).** A checkbox in `app/profile/page.tsx` opens every room. In demo mode the lesson result also hides the interview link (`!p.demo` in `Result`, `LessonView.tsx`) and the promotion. Move the toggle behind `?demo=1` or a long-press on the version line, and drop `!p.demo` from the interview CTA condition.
10. **[a11y] Figure text is too small at phone width (M).** In `components/figures/kit.tsx`, `T` defaults to `size = 9`, rendered as `fontSize = size * 1.12`. A 300-unit viewBox in a card about 300 px wide gives about 10 px text, and `sub` labels about 9 px in grey `#A79F8F`. Examples: the 13.9 "Seller picks" list and the 14.7 bar-chart labels. Raise the default to 11 (minimum effective 12 px) and use `C` for any text under 12 px. Re-lay out the figures that then clip. The office locked-room label (`text-[9px]` in `app/office/page.tsx`) needs the same.
11. **[ux] Long real-world cards slide under the sticky button bar with no cue, and table rows are ragged (S).**
    - In 9.2 KP3 and 14.7 KP2, the body text is cut mid-sentence by the bar in `LessonView.tsx`. Add a bottom gradient plus a "more below" chevron when `scrollHeight > clientHeight`, or set `scroll-padding`.
    - In `components/RealWorldCard.tsx`, rows use `justify-between`, so the value column wanders (see 9.2 "From offer to clean fixture"). Use `grid grid-cols-[minmax(0,42%)_1fr]` with a left-aligned value.
    - Change `key={k}` to `key={i}`, because row labels repeat in 3.2/3, 3.7/0, 5.6/0, 7.3/5 and 9.3/3.
12. **[ux] There is no first-run onboarding (M).** "Start your first shift" drops a new user on the office map with "0-day streak" and "Market closed". Nothing explains parts, review, interviews or how promotion works. Add 2-3 intro cards in `app/page.tsx`:
    - Pick a goal: TA or Operator. Store it and use it to order the rank 2 rooms.
    - Explain "points → checks → recap → review → interview → promotion".
    - Then go straight into `/lesson/1.1/`.

    Show "Start your streak today" instead of "0-day streak" (`app/office/page.tsx`).
13. **[code] The review pile grows without limit and is served in arbitrary order (M).** `finishPart` puts every first-try right answer in the pile at box 2, so the pile heads towards 1,559 items. `dueReview` returns insertion order and the session takes the first 15, so old misses can starve. The fix:
    - Sort the due list by box ascending, then due date ascending.
    - Put a miss that is answered right in the same lesson's recap at box 1, not box 0 due today.
    - Show the backlog ("120 due, about 20 min") on /review/.
    - Consider adding only misses and one in three rights to the pile.
14. **[code] Validation is not part of the build and misses whole classes of error (S).** In `package.json`, change `build` to `npm run validate && tsc --noEmit && next build && node scripts/rsc-alias.mjs`. In `scripts/validate-content.mjs`, also check:
    - `extras.json`: a card for every point, each `figure` registered in `FIGURES`, unique row labels, rows present for math, table and example cards.
    - `point` is in range, and every point has a question.
    - Ids match the stable-id map (item 2).

    `LESSONS = raw as Lesson[]` and `raw as unknown as ...` in `lib/extras.ts` are unchecked casts. Narrow `type` to `QType` in the validator. The content pipeline (`parse_docs.py` → `add_sections.py`, which mutates `lessons.parsed.json` and `extras.json` in place → `prepare.py`, plus the one-off `write_cat7_8.py`) needs a single `make content` entry point and a README section saying which files are sources and which are generated.
15. **[a11y] Fix dialogs and the colour-only right/wrong states (S).**
    - `LeaveSheet` in `LessonView.tsx` has no `role="dialog"`, no `aria-modal`, no Escape-to-close and no focus trap. Move focus to KEEP GOING when it opens.
    - Interview options show right and wrong only by border colour (`InterviewView.tsx`). Add a visible "Your answer" / "Correct" tag and `aria-label`s, and put the speech bubble in an `aria-live="polite"` region so screen readers hear the verdict.
    - The lesson "← ROOM" button uses `window.location.href`, a full reload. Use `router.push`.

## Evidence

Scripts and screenshots are in `/tmp/claude-0/-home-user/c21c206e-0f53-501c-af88-2ce628b3a198/scratchpad/judge/`: `fresh.js`, `demo.js`, `edge.js`, and `f*.png` (fresh user), `d*.png` (demo play-through) and `e*.png` (edge cases).
