# The Trader's Book

Learn physical commodity trading, one shift at a time.

A phone-first learning app for people heading into entry-level **Trader Assistant** and **Trade Operator** roles at energy and metals trading houses. You walk around a 2D office, step through doors into rooms, and work through short lessons. You climb a career ladder as you go.

<p>
<img src="docs/screenshots/welcome.png" width="200" alt="Welcome screen">
<img src="docs/screenshots/office.png" width="200" alt="The office floor plan">
<img src="docs/screenshots/lesson.png" width="200" alt="A lesson question">
<img src="docs/screenshots/lesson-complete.png" width="200" alt="Lesson complete with hanko stamp">
</p>

## What is in v1

- **Welcome:** a dark, cream and brass design with a red hanko seal.
- **The Office:** a floor plan with rooms you unlock. Small white dots marked Intern, Trader, TA and Operator walk between the rooms you have opened.
- **Rooms and lessons (categories 1 to 6, 38 lessons, 201 questions):**
  - Trading Floor (Rank 1): market structure, desk roles, lingo, pricing.
  - Trader's Desk (Rank 2): Trader Assistant work.
  - Operations Room (Rank 2): operator workflow.
- **Lesson player:**
  - A briefing you can swipe through, one key point at a time.
  - Four question types: multiple choice, desk scenario, true or false, and fill the gap with a word bank.
  - Feedback with the reason after each answer.
  - One second look at each missed question.
- **XP and career ladder:**
  - Rank 2 opens after 70% of the Trading Floor.
  - Rank 3 opens after 50% of both the Trader's Desk and the Operations Room.
- **Market-open streak:** weekends never break it.
- **Review:** missed questions come back after 1, 3, 7 and 14 days.
- **Transitions:**
  - Shoji doors slide shut and open as you enter a room.
  - Cards slide in, a correct answer gets a brass glow, and a wrong one gets a shake.
  - A hanko stamp marks each finished lesson and each promotion.
- **Demo mode (Profile):** opens every room so you can show the app to someone.

Progress is saved in the browser (localStorage). There are no accounts yet.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds a static site into `out/` |
| `npm run typecheck` | Checks the TypeScript |
| `npm run validate` | Checks every question has an answer, a reason and valid options |

## Deploy

The app is a static export, so it runs on Vercel, Netlify or GitHub Pages. On Vercel, import the repository and keep the defaults.

## Content

Lessons live in `data/lessons.json`. They come from the learner content docs for categories 1 to 6:

1. `scripts/content/parse_docs.py` turns a doc export into `scripts/content/lessons.parsed.json`.
2. `scripts/content/prepare.py` cleans the parsed file and builds the word banks for the fill questions. Its output is `data/lessons.json`.

Each question has a rank tag (`intern`, `ta` or `ops`), so harder questions can be gated by rank later.

## Project layout

| Path | What it holds |
| --- | --- |
| `app/` | Pages: welcome, office, room, lesson, review, career, profile |
| `components/` | Door transition, NPCs, question player, hanko and other pieces |
| `lib/` | Content, rooms, ranks, unlock rules, progress store, streak dates |
| `data/lessons.json` | All lessons and questions |
