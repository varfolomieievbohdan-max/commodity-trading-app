# Judge review 2: The Trader's Book (branch `progression`)

Reviewer: senior product engineer / UX, first look at the app. Reviewed 2 December 2026 against the static build in `out/`, at 390x844 in Playwright (touch, mobile). I played as a new user: landing, onboarding, lesson 1.1 (both parts, with some wrong answers), the lesson result, the office and a review session. I then wrote progress states into localStorage to test:

- each rank boundary and the promotion overlay
- the Career Ladder at ranks 1 to 4
- finishing a room by playing its last lesson (8.4)
- the Document Vault interview four times: fail 5/10, pass 9/10, a lower re-sit 8/10, then 10/10
- a rank 4 promotion earned through an interview
- the "never taken back" rule and demo mode

Scripts and screenshots are in `/tmp/claude-0/-home-user/c21c206e-0f53-501c-af88-2ce628b3a198/scratchpad/judge2/`.

## Scores

- **Code: 7 / 10.** Up from 6.5. `sanitize()`, the error boundary, `markMissed`, best-only interview XP, stable question ids (`data/qids.json`) and validation in `build` all landed and hold up. Points come off for:
  - a crash you can reproduce with one double tap
  - a cap in `earnedRank` that breaks the "never taken back" rule
  - demo-mode interview results leaking into real promotion
  - figure text and the 650 KB shared chunk, both still unfixed from the last review
- **App: 7 / 10.** Onboarding, the interview scene and the promotion stamp feel good, and the rank rules work exactly as specified. The reward loop is what lets it down:
  - Promotions happen silently on the lesson or interview screen that earned them.
  - The "Continue" card ignores the track you picked.
  - The review pile grows to the whole question bank.
  - Offers can be ground out by re-sitting the interview straight away.
  - Rank 4 unlocks nothing.

## Rules verified (all hold, except where noted)

| Rule | Result |
|---|---|
| Rank 2 = 6 Trading Floor lessons | 5 → rank 1; playing 1.6 → rank 2, and the overlay shows on /office |
| Rank 3 = half of Trader's Desk (3/6) and half of Operations Room (5/9) + 1 offer in any room | 3+5 with no offer → 2; 3+4 with a Trading Floor offer → 2; 3+5 with a Trading Floor offer → 3 |
| Rank 4 = 75% of 59 lessons (45) + offers in two rank 3 rooms | 44 + two offers → 3; 59 lessons with offers in Chartering, Trader's Desk and Trading Floor → 3 (correct); 45 + Chartering + a new Document Vault offer → 4 |
| Ranks shown are never taken back | Rank 3 is kept with 6 lessons. **Rank 4 is not kept** (finding 3) |
| Rank 5 is "coming later" | The office says "RANK 4 OF 5". Career shows rank 5 as "NEXT" (finding 8) |
| The interview opens only when the room is done | Holds. With 3 of 4 lessons done it is locked; after playing 8.4 the result shows "ROOM DONE: SIT THE INTERVIEW" |
| XP only on a new best | 5/10 +25, 9/10 +50, 8/10 +0, 10/10 +5. Correct |
| Only misses go into review | 5 misses → +5 items, 1 miss → +1. Correct |
| Earlier review fixes | Orphaned ids, corrupt state, the error boundary, interview XP, the leave dialog, the question shown after answering, ✓/✗ tags and "Start your streak today" all hold |

No horizontal overflow on any page and no console errors, except the crash in finding 1.

## Prioritised findings

### 1. [bug] Double-tapping CONTINUE crashes the lesson or review (S)

**Repro.** In lesson 1.1, open the second quick check, which has 2 questions. Answer the first, then tap CONTINUE twice within about 150 ms. The page shows "Something broke: Cannot read properties of undefined (reading 'id')" and the unsaved part is lost.

**Cause.** In `components/QuestionPlayer.tsx`, the feedback panel sits in an `AnimatePresence`. While it animates out, its CONTINUE button stays clickable and still holds the old `next` closure. The second tap runs `setPos(p => p + 1)` again, so `queue[pos]` is undefined and `byId.get(...)!` fails. With longer queues it silently skips a question instead of crashing.

**Fix.**
- Add `const advancing = useRef(false)` to `Player`.
- In `next()`: `if (advancing.current) return; advancing.current = true;`. Reset it in a `useEffect` on `[pos]`.
- Give the exit variant `pointerEvents: 'none'`.
- As a backstop, `if (!q) return null` after the lookup.

### 2. [ux] Promotions are earned on one screen and celebrated on another (S/M)

**What happens.**
- Finishing 1.6 earns rank 2, but the lesson result says nothing about it. Its "NEXT RANK" block moves straight on to rank 3, showing "0 of 3 / 0 of 5 / 0 of 1", so the moment reads as a step backwards.
- The same thing happens after the interview that earns rank 4. The result says "An offer counts toward your next promotion. Check the Career Ladder." That is plain text, not a link, and it is wrong, because this offer was the promotion.
- The overlay appears only on `/office/`. A player who taps "NEXT: LESSON 2.1" may not see it for days.

**Fix.**
- Move the check `ready && !p.demo && earnedRank(p) > p.rank` into a `usePromotion()` hook in `components/Promotion.tsx`.
- Render `<Promotion>` from `Result` in `app/lesson/[id]/LessonView.tsx` and from the result phase of `app/interview/[id]/InterviewView.tsx`, as well as from the office.
- In `Result`, while a promotion is pending, show "Promoted: <title>" instead of the next-rank rows.
- In the interview, when the offer completes a promotion, say so. Otherwise, make "Career Ladder" a `<Link href="/career/">`.

### 3. [bug] An earned rank 4 is taken back (S)

**Cause.** `lib/ranks.ts` `earnedRank` uses `Math.min(p.rank, 3)` as its floor.

**Repro.** Stored `rank: 4` with 40 of 59 rank 3 lessons shows "RANK 3 OF 5 · Senior TA or Operator". This will happen to real players as soon as lessons are added to Chartering, Legal Suite, Document Vault or Research Library, because 45 of 59 drops below 75%. The cap is not needed: the old rules never let `p.rank` go above 3.

**Fix.**
- Use `Math.max(computedRank(p), p.demo ? 1 : p.rank)`, keeping the outer `Math.min(TOP_RANK, …)`.
- Clamp in `sanitize()` in `lib/progress.ts` with `rank: Math.min(4, Math.max(1, num(raw.rank, 1)))`, importing `TOP_RANK`.
- A related problem: a save holding `rank: 5` (I tested this) is shown as rank 3 with 0 lessons done. Clamping to `TOP_RANK` is fine, but decide on purpose whether a legacy `rank` should grant anything.

### 4. [bug] Demo mode leaks interview offers into real promotion (S)

**Repro.** At rank 2, with half of each track done and no offer, turn on demo mode. `/interview/document-vault/` opens with 0 of its lessons done. `interviewOpen` returns true in demo, and the question pool is "72 lessons you have covered". Pass it, turn demo off, and the office promotes you to rank 3. `finishInterview` in `lib/progress.ts` records the result and pays XP whatever the demo state.

**Fix.** In demo mode, either do not write `interviews`, `xp` or `review` in `finishInterview`, or store `{ best, at, demo: true }` and have `offers()` in `lib/ranks.ts` skip entries marked demo. Say so in the demo-mode copy in `app/profile/page.tsx`.

### 5. [ux] The track picked at onboarding does not steer the "Continue" card (S)

**What happens.** I picked Trader Assistant. After the rank 2 overlay, the office "CONTINUE" card still points to Trading Floor lesson 2.1. It does the same at rank 3. The Trader's Desk is labelled "Your track · 0% done", but nothing sends you there. The cause is in `app/office/page.tsx`: `upNext` walks `ROOMS` in declaration order, so the Trading Floor always wins.

**Fix.** Build the candidate rooms from what the next rank needs:
- the `href`s returned by `nextRankNeeds(p)`, ordered by `p.track` (Trader's Desk first for `ta`, Operations Room first for `ops`)
- then the remaining open rooms

Also show a second, smaller card for the other track.

### 6. [ux] The review pile grows to the whole question bank (M)

**What happens.** `finishPart` puts every first-try right answer in review at box 2. After one lesson the pile is 17 items, so the full course would put about 1,559 items in it. Each right answer then needs 3 more correct reviews (3, 7 and 14 days) before it leaves. That is about 4,700 review answers against 1,559 lesson answers. At 3 lessons a day, about 45 new items come due every 3 days, against sessions of 15. Review becomes a chore that never ends, and the red badge never clears. Meanwhile the profile's "To review" shows the pile (17), not what is due (2), which contradicts the Review tab.

**Fix.** In `lib/progress.ts` `finishPart`:
- Add misses at box 0, as now.
- Add rights only for scenario and fill questions, or 1 in 3, at box 3 (7 days).
- Optionally cap new right answers per day.

In `app/profile/page.tsx`, rename the stat to "In the pile", or show `dueReview(p, hasQuestion).length` as "Due".

### 7. [ux] Interview offers can be ground out by re-sitting straight away (S/M)

**What happens.** After "Not yet, 5/10", SIT IT AGAIN deals 10 fresh questions at once. A determined player can keep re-sitting until luck gives 8/10. True/false questions alone give 50% by guessing. Since offers now gate promotion, this hollows out the 合 stamp.

**Fix.** In `app/interview/[id]/InterviewView.tsx` and `lib/interview.ts`, after a sit below `PASS`, allow the second round only once that sit's misses have been cleared in review, or from the next day. Store `last: date` in `interviews`. Say this in the result copy ("Clear your 5 misses in review, then come back").

The locked intro is a dead end. Add a link to the next unfinished lesson there, using `nextLesson(p, room)`.

### 8. [ux] The Career Ladder hides what you need under the fold, and has odd states at the top (S)

**What happens.**
- The ladder runs from 5 down to 1, so at 390x844 the "YOU ARE HERE" card for ranks 1 and 2 sits at the bottom, cut by the nav. At rank 2, the interview hint is clipped mid-sentence.
- At rank 4, Head of Desk shows as "RANK 5 · NEXT" in brass, while the card says "The top rank for now". The "map is being built" sentence appears twice.
- The rank 3 rows have no links and no breakdown by room.
- The rank 2 "Interview offers" hint does not say that the Trader's Desk (6 lessons) is the cheapest room to finish, against 23 lessons for the Trading Floor.

**Fix**, in `app/career/page.tsx`:
- Put the current-rank card, with its needs, above the ladder, or call `scrollIntoView({ block: 'center' })` on mount.
- Label rows with `r.n > TOP_RANK` as "COMING LATER", never "NEXT".
- Drop the duplicate top-rank sentence.

In `lib/ranks.ts` `nextRankNeeds`:
- For rank 3, give one row per room with an `href`, or link each room in the hint.
- For rank 2, add "Quickest: finish the Trader's Desk (6 lessons)".

### 9. [ux] Rank 4 is a promotion to nothing (M, product)

**What happens.** The Junior Trader overlay reads "Your own book. The map, where you run cargoes yourself, is being built." No room, mode or badge opens. The reward that takes the most effort, 45 lessons and 2 offers, pays less than rank 2, which opened two rooms.

**Recommendation**, given the owner's question about simulations: keep questions and answers for ranks 1 to 3 and start the simulation at rank 4. Ship a small first slice that rank 4 opens: one guided cargo, FOB to DES, using what the player has already learnt. Until then, give rank 4 something concrete:
- a "final round" interview drawn from all rooms, in `lib/interview.ts`
- or a Junior Trader certificate on the profile

Show the rank 4 row as "preview".

### 10. [a11y] The promotion overlay is not a real modal, and small text is still small (S)

**What happens.**
- `components/Promotion.tsx` has `role="dialog"` but no `aria-modal` and no `aria-labelledby`. Focus stays on `<body>`, Tab reaches the office links behind the overlay, and Escape does nothing.
- Figure labels are still drawn at `size = 9` (about 10 px) in `components/figures/kit.tsx`. This is item 10 from the first review, not done; see "sells FOB / owns the cargo" in 1.1.
- The review badge in `components/BottomNav.tsx` and the NPC bubbles in `components/Npcs.tsx` use `text-[9px]`.

**Fix.**
- Add `aria-modal="true"` and `aria-labelledby` pointing at the `h2`.
- `autoFocus` the TAKE YOUR NEW SEAT button.
- Close on Escape, and set `inert` on `<main>` while the overlay is open.
- Raise `T` to `size = 11` and re-lay out any figure that clips.
- Use 11 px as the minimum for UI text.

### 11. [ux] Polish: overlapping labels on the office and in lessons (S)

**What happens.**
- The "MORE BELOW ↓" chip sits over the last line of the real-world card ("No exchange sits in the middle") in 1.1.
- On the office map, NPC dots and speech bubbles cover "OPEN" and "Foundations · 26% done" on the Trading Floor.

**Fix.**
- In `app/lesson/[id]/LessonView.tsx`, place the chip inside the sticky bar, in the row with the dots, not at `-top-9` over the content. Or add `pb-12` to the card stack while `more` is true.
- In `components/Npcs.tsx`, keep NPC paths and bubbles out of the bottom 40 px and top 30 px of each room box.

### 12. [perf] The whole question bank still loads on every route (L)

**What happens.** Chunk `out/_next/static/chunks/170-*.js` is still 652 KB, holding `data/lessons.json`, and every page loads it, including the office and the career page. This is item 6 from the first review, not done. It will get worse as the simulation adds data.

**Fix.** As before:
- Pass `lesson` and `extras` to `LessonView` from the server `page.tsx`.
- Have `prepare.py` emit a slim `data/catalog.json` (ids, titles, categories, counts) for rooms, ranks and the office.
- Load question bodies per room with `import()` for review and interviews.
