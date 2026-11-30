'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import type { RoomId } from '@/lib/rooms';

type Pt = [x: number, y: number, pause?: number];

interface NpcDef {
  role: 'Intern' | 'Trader' | 'TA' | 'Operator';
  /** All rooms on this walk must be open, otherwise `fallback` is used. */
  needs: RoomId[];
  path: Pt[];
  fallback?: { needs: RoomId[]; path: Pt[] };
  jobs: string[];
}

// Coordinates are on the 350 x 520 floor plan. Doors: Trader's Desk (77,169), Ops Room (253,169).
const NPCS: NpcDef[] = [
  { role: 'Intern', needs: ['trading-floor'], path: [[40, 32, 3], [150, 32], [150, 96, 2], [300, 96], [300, 64, 2.5], [40, 64]], jobs: ['reading Platts', 'updating the morning report', 'what is a crack spread?'] },
  { role: 'Trader', needs: ['trading-floor'], path: [[300, 32, 4], [212, 32, 2], [212, 64, 3], [300, 64]], jobs: ['fixing Brent window…', 'bid 82.40', 'who has the arb?'] },
  { role: 'Intern', needs: ['trading-floor'], path: [[120, 96, 2], [230, 96, 1.5], [230, 32, 3], [120, 32]], jobs: ['booking a hedge', 'coffee run'] },
  {
    role: 'TA', needs: ['trading-floor', 'traders-desk'],
    path: [[96, 96, 2], [77, 150], [77, 186], [44, 212, 3], [140, 212, 2], [77, 186], [77, 150]],
    fallback: { needs: ['trading-floor'], path: [[96, 96, 3], [180, 96, 2], [180, 64, 2]] },
    jobs: ['booking the recap', 'P&L explain', 'sending the position'],
  },
  { role: 'TA', needs: ['traders-desk'], path: [[30, 196, 3], [150, 196, 2], [150, 232, 3], [30, 232]], jobs: ['morning report sent', 'checking marks'] },
  { role: 'Operator', needs: ['operations-room'], path: [[200, 196, 3], [324, 196, 2], [324, 236, 3], [200, 236]], jobs: ['NOR tendered', 'nominating vessel', 'laytime running'] },
  {
    role: 'Operator', needs: ['trading-floor', 'operations-room'],
    path: [[286, 96, 3], [253, 150], [253, 186], [300, 222, 3], [220, 222, 2], [253, 186], [253, 150]],
    jobs: ['vessel accepted', 'B/L issued', 'chasing the surveyor'],
  },
];

function keyframes(path: Pt[]) {
  const pts = [...path, path[0]];
  const left: string[] = [];
  const top: string[] = [];
  const t: number[] = [];
  let time = 0;
  const SPEED = 26; // floor-plan px per second: an unhurried walk
  pts.forEach(([x, y, pause = 0], i) => {
    if (i > 0) {
      const [px, py] = pts[i - 1];
      time += Math.hypot(x - px, y - py) / SPEED;
    }
    left.push(`${(x / 350) * 100}%`);
    top.push(`${(y / 520) * 100}%`);
    t.push(time);
    if (pause && i < pts.length - 1) {
      time += pause;
      left.push(`${(x / 350) * 100}%`);
      top.push(`${(y / 520) * 100}%`);
      t.push(time);
    }
  });
  return { left, top, times: t.map((v) => v / time), duration: time };
}

export function Npcs({ open }: { open: Set<RoomId> }) {
  const reduce = useReducedMotion();
  const walkers = useMemo(
    () =>
      NPCS.flatMap((n) => {
        if (n.needs.every((r) => open.has(r))) return [{ ...n, kf: keyframes(n.path) }];
        if (n.fallback && n.fallback.needs.every((r) => open.has(r))) return [{ ...n, kf: keyframes(n.fallback.path) }];
        return [];
      }),
    [open],
  );

  // Every few seconds one person says what they are working on.
  const [talking, setTalking] = useState<{ i: number; text: string } | null>(null);
  useEffect(() => {
    if (!walkers.length) return;
    let n = 0;
    const id = setInterval(() => {
      n++;
      if (n % 2 === 0) return setTalking(null);
      const i = Math.floor(Math.random() * walkers.length);
      const jobs = walkers[i].jobs;
      setTalking({ i, text: jobs[Math.floor(Math.random() * jobs.length)] });
    }, 2600);
    return () => clearInterval(id);
  }, [walkers]);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {walkers.map((w, i) => (
        <motion.div
          key={`${w.role}-${i}-${w.kf.duration}`}
          className="absolute"
          initial={{ left: w.kf.left[0], top: w.kf.top[0] }}
          animate={reduce ? undefined : { left: w.kf.left, top: w.kf.top }}
          transition={{ duration: w.kf.duration, times: w.kf.times, ease: 'linear', repeat: Infinity, delay: i * 0.5 }}
        >
          <div className="relative -translate-x-1/2 -translate-y-1/2">
            <motion.div
              className="h-[7px] w-[7px] rounded-full bg-cream shadow-[0_0_8px_rgba(242,235,221,0.55)]"
              animate={reduce ? undefined : { scale: [1, 1.12, 1] }}
              transition={{ duration: 0.7, repeat: Infinity }}
            />
            <span className="absolute left-[10px] top-[-3px] whitespace-nowrap text-[7.5px] font-medium uppercase tracking-[0.14em] text-muted">
              {w.role}
            </span>
            <AnimatePresence>
              {talking?.i === i && (
                <motion.span
                  key={talking.text}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="absolute bottom-[10px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line3 bg-ink px-1.5 py-0.5 text-[9px] text-muted"
                >
                  {talking.text}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
