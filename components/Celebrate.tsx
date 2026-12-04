'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { isMilestone, milestoneBonus, nextMilestone } from '@/lib/combo';
import { Hanko } from './Hanko';

/**
 * The reward layer for answering: a brush circle (maru) round the right answer, a cross (batsu) on a
 * wrong pick, gold-leaf bursts, a floating XP figure, the run meter, the milestone moment and the
 * gold leaf that falls when a part is saved. Everything is transform/opacity only, so it stays smooth
 * on phones, and it all steps aside under prefers-reduced-motion.
 */

const LEAF = ['#C9A961', '#E2C98A', '#A98B45', '#F2EBDD'];

/** Seeded so a burst looks the same on every render of the same moment. */
function rng(seed: number) {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** A hand-drawn ellipse in pixel space: a little more than one turn, slightly wobbly, like a brush. */
function brushPath(w: number, h: number) {
  const cx = w / 2, cy = h / 2, rx = w / 2 + 4, ry = h / 2 + 5;
  const pts: string[] = [];
  const steps = 72;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = Math.PI * 1.08 + t * Math.PI * 2.12; // start left, go round, overlap the start a little
    const wob = 1 + 0.025 * Math.sin(t * 9) - 0.04 * t; // closes a touch inside where it began
    // A squircle (superellipse) hugs the option's box instead of cutting its corners.
    const c = Math.cos(a), s = Math.sin(a);
    const x = Math.sign(c) * Math.pow(Math.abs(c), 0.45), y = Math.sign(s) * Math.pow(Math.abs(s), 0.45);
    pts.push(`${(cx + x * rx * wob).toFixed(1)} ${(cy + y * ry * wob).toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
}

/** Japanese teachers mark a right answer with a circle. Ours is a brass brush stroke drawn round the option. */
export function Maru({ delay = 0 }: { delay?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current?.parentElement;
    if (el) setBox({ w: el.offsetWidth, h: el.offsetHeight });
  }, []);
  return (
    <svg ref={ref} className="pointer-events-none absolute left-0 top-0 overflow-visible" width={box?.w ?? 0} height={box?.h ?? 0} aria-hidden>
      {box && (
        <motion.path
          d={brushPath(box.w, box.h)}
          fill="none"
          stroke="#E2C98A"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1 1"
          initial={reduce ? false : { strokeDashoffset: 1, opacity: 0.5 }}
          animate={{ strokeDashoffset: 0, opacity: 0.9 }}
          transition={{ delay, duration: 0.55, ease: [0.6, 0.05, 0.3, 1] }}
        />
      )}
    </svg>
  );
}

/** A red ink cross, two quick strokes, on the option you picked when it was wrong. */
export function Batsu() {
  const reduce = useReducedMotion();
  const stroke = (d: string, delay: number) => (
    <motion.path
      d={d}
      fill="none"
      stroke="#B8432F"
      strokeWidth={2.6}
      strokeLinecap="round"
      pathLength={1}
      strokeDasharray="1 1"
      initial={reduce ? false : { strokeDashoffset: 1 }}
      animate={{ strokeDashoffset: 0 }}
      transition={{ delay, duration: 0.16, ease: 'easeOut' }}
    />
  );
  return (
    <svg className="pointer-events-none absolute right-3 top-1/2 h-7 w-7 -translate-y-1/2" viewBox="0 0 24 24" aria-hidden>
      {stroke('M5 5 L19 19', 0)}
      {stroke('M19 5 L5 19', 0.12)}
    </svg>
  );
}

/** Gold leaf flying out from a point. `big` is used by milestones. */
export function Burst({ seed = 1, count = 12, big = false, className = 'right-8 top-1/2' }: { seed?: number; count?: number; big?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const bits = useMemo(() => {
    const r = rng(seed * 9301 + 49297);
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2 + r() * 0.6;
      const d = (big ? 90 : 38) + r() * (big ? 120 : 40);
      return { x: Math.cos(a) * d, y: Math.sin(a) * d * 0.8, rot: r() * 540 - 270, size: (big ? 6 : 4) + r() * (big ? 6 : 4), color: LEAF[i % LEAF.length], round: r() > 0.6 };
    });
  }, [seed, count, big]);
  if (reduce) return null;
  return (
    <span className={`pointer-events-none absolute h-0 w-0 ${className}`} aria-hidden>
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute left-0 top-0 block"
          style={{ width: b.size, height: b.size * (b.round ? 1 : 0.6), background: b.color, borderRadius: b.round ? '50%' : 1, marginLeft: -b.size / 2, marginTop: -b.size / 2 }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
          animate={{ x: [0, b.x, b.x * 1.08], y: [0, b.y, b.y + (big ? 60 : 24)], opacity: [1, 1, 0], scale: [0.4, 1, 0.9], rotate: [0, b.rot * 0.7, b.rot] }}
          transition={{ duration: big ? 1.3 : 0.75, ease: [0.15, 0.7, 0.4, 1], times: [0, 0.6, 1] }}
        />
      ))}
    </span>
  );
}

/** "+10 XP" rising off the right answer. */
export function XpFloat({ xp, bonus = 0 }: { xp: number; bonus?: number }) {
  const reduce = useReducedMotion();
  if (!xp && !bonus) return null;
  return (
    <motion.span
      className="pointer-events-none absolute -top-2 right-3 whitespace-nowrap font-serif text-[22px] font-semibold text-brassHi [text-shadow:0_2px_12px_rgba(201,169,97,0.55)]"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.7 }}
      animate={reduce ? { opacity: [0, 1, 0] } : { opacity: [0, 1, 1, 0], y: [8, -14, -30, -46], scale: [0.7, 1.15, 1, 0.95] }}
      transition={{ duration: 1.15, times: [0, 0.25, 0.7, 1], ease: 'easeOut' }}
      aria-hidden
    >
      +{xp + bonus} XP
    </motion.span>
  );
}

/** The run meter in the question header: a ring that fills toward the next milestone. */
export function RunMeter({ run, broke }: { run: number; broke: number }) {
  const reduce = useReducedMotion();
  const { from, to } = nextMilestone(run);
  const share = isMilestone(run) ? 1 : (run - from) / (to - from);
  const hot = run >= 5;
  const R = 12.5;
  const C = 2 * Math.PI * R;
  const visible = run >= 2 || broke >= 3;
  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="meter"
          className="relative flex h-9 shrink-0 items-center gap-1.5"
          initial={{ opacity: 0, scale: 0.6, width: 0 }}
          animate={{ opacity: 1, scale: 1, width: 'auto' }}
          exit={{ opacity: 0, scale: 0.6, width: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 26 }}
          aria-label={run ? `${run} right in a row` : `Run of ${broke} ended`}
          role="status"
        >
          <motion.div
            key={run}
            className="relative h-8 w-8"
            initial={reduce || run < 2 ? false : { scale: 1.35 }}
            animate={run === 0 ? { scale: [1, 0.85, 1], x: [0, -3, 3, -2, 0] } : { scale: 1 }}
            transition={run === 0 ? { duration: 0.4 } : { type: 'spring', stiffness: 500, damping: 14 }}
          >
            {hot && !reduce && <span className="absolute inset-0 animate-[runglow_1.6s_ease-in-out_infinite] rounded-full" aria-hidden />}
            <svg viewBox="0 0 32 32" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="16" cy="16" r={R} fill="none" stroke="#2A2824" strokeWidth="2.5" />
              <motion.circle
                cx="16"
                cy="16"
                r={R}
                fill="none"
                stroke={run === 0 ? '#B8432F' : '#C9A961'}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={C}
                initial={false}
                animate={{ strokeDashoffset: C * (1 - (run === 0 ? 0 : Math.max(0.04, share))) }}
                transition={{ type: 'spring', stiffness: 160, damping: 22 }}
              />
            </svg>
            <span className={`absolute inset-0 flex items-center justify-center font-serif font-semibold tabular-nums ${run === 0 ? 'text-[20px] text-[#D98C7A]' : hot ? 'text-[15px] text-brassHi' : 'text-[15px] text-cream'}`}>
              {run === 0 ? '×' : run}
            </span>
          </motion.div>
          <span className={`font-jp text-[13px] leading-none ${run === 0 ? 'text-[#D98C7A]' : 'text-brass'}`} aria-hidden>
            連
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const MOMENTS: Record<number, { seal: string; title: string; line: string }> = {
  5: { seal: '五連', title: 'Five in a row', line: 'Hot hand. Keep the book clean.' },
  10: { seal: '十連', title: 'Ten in a row', line: 'The desk is starting to notice.' },
  20: { seal: '二十連', title: 'Twenty in a row', line: 'Book of the year. Head of Desk material.' },
};

/** The milestone moment: the seal slams down, gold leaf flies, a ticker runs across. Tap to skip. */
export function Milestone({ run, onDone }: { run: number; onDone: () => void }) {
  const reduce = useReducedMotion();
  const m = MOMENTS[run] ?? { seal: '連', title: `${run} in a row`, line: 'Unstoppable. Nobody trades a run like this.' };
  const bonus = milestoneBonus(run);
  const big = run >= 20;
  useEffect(() => {
    const t = setTimeout(onDone, reduce ? 1400 : big ? 2600 : 2100);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onDone();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [onDone, reduce, big]);
  const tape = `▲ ${run} IN A ROW   ▲ +${bonus} XP   `;
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-ink/90"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      onClick={onDone}
      role="alert"
      aria-label={`${m.title}. Bonus ${bonus} XP.`}
    >
      {/* Light from the centre, like a trading floor bell moment. */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(201,169,97,0.28) 0%, rgba(201,169,97,0.08) 35%, transparent 65%)' }}
        initial={reduce ? false : { scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
      {!reduce && (
        <div className="pointer-events-none absolute inset-x-0 top-[22%] -rotate-3 border-y border-brass/40 bg-[#14120D]/90 py-1.5" aria-hidden>
          <div className="flex w-max animate-[tape_7s_linear_infinite] whitespace-nowrap font-mono text-[12px] tracking-[0.2em] text-brass">
            <span>{tape.repeat(6)}</span>
            <span>{tape.repeat(6)}</span>
          </div>
        </div>
      )}
      <motion.div
        className="relative flex flex-col items-center px-8 text-center"
        initial={reduce ? false : { x: 0 }}
        animate={reduce ? {} : { x: [0, -6, 5, -3, 0], y: [0, 3, -2, 1, 0] }}
        transition={{ delay: 0.32, duration: 0.3 }}
      >
        <div className="relative">
          <Hanko size={big ? 124 : 108} text={m.seal} stamp delay={0.12} />
          <Burst seed={run} count={big ? 34 : 22} big className="left-1/2 top-1/2" />
        </div>
        <motion.span className="label mt-8 text-brass" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
          Streak bonus · +{bonus} XP
        </motion.span>
        <motion.h2 className="m-0 mt-2 font-serif text-[40px] font-medium leading-none text-cream" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
          {m.title}
        </motion.h2>
        <motion.p className="m-0 mt-3 max-w-[260px] text-sm text-paper" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          {m.line}
        </motion.p>
        <motion.span className="mt-10 text-[11px] tracking-[0.18em] text-dim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
          TAP TO CARRY ON
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

/** Gold leaf drifting down over an end screen. Plays once. */
export function LeafFall({ count = 28, seed = 7 }: { count?: number; seed?: number }) {
  const reduce = useReducedMotion();
  const bits = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, (_, i) => ({
      left: r() * 100,
      delay: r() * 0.9,
      dur: 2.2 + r() * 1.6,
      sway: (r() - 0.5) * 80,
      rot: r() * 720 - 360,
      size: 5 + r() * 6,
      color: LEAF[i % LEAF.length],
    }));
  }, [count, seed]);
  if (reduce) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40 mx-auto h-dvh max-w-[430px] overflow-hidden" aria-hidden>
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute -top-4 block"
          style={{ left: `${b.left}%`, width: b.size, height: b.size * 0.6, background: b.color, borderRadius: 1 }}
          initial={{ y: '0vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: ['0vh', '10vh', '80vh', '105vh'], x: [0, b.sway, -b.sway / 2, b.sway / 3], rotate: [0, b.rot / 4, b.rot * 0.8, b.rot], opacity: [0, 1, 1, 0] }}
          transition={{ delay: b.delay, duration: b.dur, ease: 'linear', times: [0, 0.1, 0.8, 1] }}
        />
      ))}
    </div>
  );
}
