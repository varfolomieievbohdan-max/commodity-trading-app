'use client';

/* The interview office: a Head of Desk behind his desk, a sea window with ships passing, a ticking clock.
   Everything loops gently. `mood` drives the interviewer: talking, a nod for a right answer, a shake for a wrong one. */

import { motion, useReducedMotion, type TargetAndTransition } from 'framer-motion';
import { useEffect, useState } from 'react';

export type Mood = 'idle' | 'talking' | 'nod' | 'shake';

const B = '#C9A961';
const C = '#F2EBDD';
const SKIN = '#C99B78';
const SKIN_D = '#A97C5C';
const SUIT = '#1E2531';
const SUIT_D = '#161B24';

const loop = (duration: number, extra: object = {}) => ({ duration, repeat: Infinity, ease: 'linear' as const, ...extra });
const sway = (duration: number, delay = 0) => ({ duration, repeat: Infinity, repeatType: 'mirror' as const, ease: 'easeInOut' as const, delay });

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function Clock({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const now = useClock();
  const s = now ? now.getSeconds() : 0;
  const m = now ? now.getMinutes() + s / 60 : 10;
  const h = now ? (now.getHours() % 12) + m / 60 : 10;
  const hand = (deg: number, len: number, w: number, color: string) => (
    <line x1={cx} y1={cy} x2={cx} y2={cy - len} stroke={color} strokeWidth={w} strokeLinecap="round" transform={`rotate(${deg} ${cx} ${cy})`} style={{ transition: 'transform 0.25s cubic-bezier(.4,2,.5,1)' }} />
  );
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 2.5} fill="#2A2218" />
      <circle cx={cx} cy={cy} r={r} fill="#EDE5D3" stroke={B} strokeWidth="1.2" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={cx} y1={cy - r + 1.5} x2={cx} y2={cy - r + (i % 3 === 0 ? 4.5 : 3)} stroke="#3A332A" strokeWidth={i % 3 === 0 ? 1.1 : 0.6} transform={`rotate(${i * 30} ${cx} ${cy})`} />
      ))}
      {hand(h * 30, r * 0.5, 1.6, '#2A241C')}
      {hand(m * 6, r * 0.75, 1.1, '#2A241C')}
      {hand(s * 6, r * 0.82, 0.5, '#B8432F')}
      <circle cx={cx} cy={cy} r={1.2} fill="#2A241C" />
    </g>
  );
}

function Tanker() {
  // a VLCC-style tanker: long low hull, bridge aft, pipes on deck
  return (
    <g>
      <path d="M0 10 L104 10 L112 2 L112 10 L110 16 L4 16 Z" fill="#2C1E1A" />
      <path d="M2 10 L106 10 L106 12 L2 12 Z" fill="#6E2A22" opacity="0.9" />
      <rect x={8} y={-1} width={16} height={11} fill="#D9D0BF" />
      <rect x={10} y={-6} width={11} height={5} fill="#D9D0BF" />
      <rect x={14} y={-11} width={3} height={5} fill="#3A332A" />
      <rect x={10} y={1} width={12} height={1.6} fill="#2A3A4A" />
      <line x1={28} y1={8} x2={100} y2={8} stroke="#8A8272" strokeWidth="0.8" />
      {[40, 58, 76, 94].map((x) => <rect key={x} x={x} y={5} width={2} height={3} fill="#8A8272" />)}
    </g>
  );
}

function Boxship() {
  const cols = ['#7A3B2E', '#2F4A5C', '#8C7A3E', '#3E5A44', '#6B4A6A'];
  return (
    <g>
      <path d="M0 8 L62 8 L58 13 L4 13 Z" fill="#1F2630" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={6 + i * 5.4} y={3 + (i % 3)} width={5} height={5 - (i % 3)} fill={cols[i % 5]} />
      ))}
      <rect x={52} y={-2} width={6} height={10} fill="#C9C2B2" />
    </g>
  );
}

function Gull() {
  return (
    <motion.path d="M0 2 Q3 -1 6 2 Q9 -1 12 2" stroke="#D9D0BF" strokeWidth="0.9" fill="none" animate={{ scaleY: [1, -0.4, 1] }} transition={loop(0.7)} style={{ transformBox: 'fill-box', originY: '50%' }} />
  );
}

export function InterviewScene({ mood = 'idle' }: { mood?: Mood }) {
  const still = useReducedMotion() ?? false;
  const a = (v: TargetAndTransition): TargetAndTransition => (still ? {} : v);

  const head =
    mood === 'nod' ? { y: [0, 2.5, 0, 2.5, 0], rotate: 0 } : mood === 'shake' ? { rotate: [0, -5, 5, -4, 0], y: 0 } : { rotate: [-1.5, 1.5], y: 0 };
  const headT = mood === 'nod' || mood === 'shake' ? { duration: 1, ease: 'easeInOut' as const } : sway(5);

  return (
    <svg viewBox="0 0 360 250" className="block h-auto w-full" role="img" aria-label="The Head of Desk sits behind his desk. Through the window behind him, ships cross the sea.">
      <defs>
        <linearGradient id="iv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A2232" />
          <stop offset="0.75" stopColor="#4A3A2C" />
          <stop offset="1" stopColor="#8C6A42" />
        </linearGradient>
        <linearGradient id="iv-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24303A" />
          <stop offset="1" stopColor="#0E1820" />
        </linearGradient>
        <linearGradient id="iv-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A1813" />
          <stop offset="1" stopColor="#12110D" />
        </linearGradient>
        <linearGradient id="iv-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A2A1C" />
          <stop offset="1" stopColor="#1E160F" />
        </linearGradient>
        <radialGradient id="iv-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#E2C98A" stopOpacity="0.9" />
          <stop offset="1" stopColor="#E2C98A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="iv-lamp" cx="0.5" cy="0" r="1">
          <stop offset="0" stopColor="#E2C98A" stopOpacity="0.16" />
          <stop offset="1" stopColor="#E2C98A" stopOpacity="0" />
        </radialGradient>
        <clipPath id="iv-window">
          <rect x={78} y={18} width={246} height={118} />
        </clipPath>
      </defs>

      {/* Wall */}
      <rect width={360} height={250} fill="url(#iv-wall)" />
      <rect x={0} y={150} width={360} height={2} fill="#221F18" />

      {/* Window view */}
      <g clipPath="url(#iv-window)">
        <rect x={78} y={18} width={246} height={118} fill="url(#iv-sky)" />
        <circle cx={268} cy={92} r={26} fill="url(#iv-sun)" />
        <circle cx={268} cy={92} r={7} fill="#E2C98A" opacity="0.85" />
        <motion.g animate={a({ x: [0, 60] })} transition={sway(38)}>
          <ellipse cx={120} cy={42} rx={26} ry={4} fill="#D9D0BF" opacity="0.1" />
          <ellipse cx={210} cy={30} rx={34} ry={4.5} fill="#D9D0BF" opacity="0.08" />
        </motion.g>
        <path d="M78 96 L104 86 L126 90 L150 82 L176 92 L190 96 Z" fill="#1B2128" />
        {/* port cranes on the right */}
        <g fill="none" stroke="#141A20" strokeWidth="1.6">
          <path d="M300 96 L300 66 L318 66 M300 70 L326 70 M306 66 L306 96" />
          <path d="M318 96 L318 74 L332 74" />
        </g>
        <motion.circle cx={318} cy={64} r={1.3} fill="#E04A3A" animate={a({ opacity: [1, 0.15, 1] })} transition={loop(1.6)} />
        <rect x={78} y={96} width={246} height={40} fill="url(#iv-sea)" />
        <rect x={238} y={97} width={60} height={1.2} fill="#E2C98A" opacity="0.35" />
        {/* far container ship, right to left */}
        <motion.g initial={{ x: 330, y: 87 }} animate={a({ x: [330, 30] })} transition={loop(70)}>
          <g transform="scale(0.8)">
            <Boxship />
          </g>
        </motion.g>
        {/* near tanker, left to right, gently riding the swell */}
        <motion.g initial={{ x: -10, y: 104 }} animate={a({ x: [-130, 340], y: [104, 105, 104] })} transition={{ x: loop(46), y: sway(3) }}>
          <Tanker />
          <motion.path d="M-2 15 L-30 16" stroke="#9FB0BC" strokeWidth="0.8" opacity="0.5" animate={a({ opacity: [0.2, 0.6, 0.2] })} transition={loop(2)} />
        </motion.g>
        {/* waves */}
        {[112, 121, 130].map((y, i) => (
          <motion.path
            key={y}
            d={`M60 ${y} q6 -2 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0`}
            stroke="#5A7486"
            strokeWidth="0.6"
            fill="none"
            opacity={0.35 - i * 0.07}
            animate={a({ x: i % 2 ? [0, -24] : [-24, 0] })}
            transition={loop(4 + i * 1.5)}
          />
        ))}
        <motion.g initial={{ x: 120, y: 50 }} animate={a({ x: [100, 250], y: [50, 40, 54] })} transition={{ x: sway(14), y: sway(5) }}>
          <Gull />
        </motion.g>
        <motion.g initial={{ x: 150, y: 60 }} animate={a({ x: [140, 220], y: [62, 56, 64] })} transition={{ x: sway(17, 2), y: sway(4) }}>
          <g transform="scale(0.7)">
            <Gull />
          </g>
        </motion.g>
      </g>
      {/* window frame */}
      <rect x={74} y={14} width={254} height={126} fill="none" stroke="#3A2E20" strokeWidth="8" />
      <rect x={74} y={14} width={254} height={126} fill="none" stroke={B} strokeWidth="0.6" opacity="0.5" />
      <rect x={199} y={18} width={4} height={118} fill="#3A2E20" />
      <rect x={70} y={138} width={262} height={5} fill="#2E2418" />

      {/* clock */}
      <Clock cx={38} cy={48} r={17} />

      {/* framed certificate and bookshelf on the left wall */}
      <rect x={22} y={82} width={32} height={24} fill="#1E1B15" stroke="#5A4A30" />
      <rect x={27} y={87} width={22} height={2} fill="#6E675A" />
      <rect x={27} y={92} width={16} height={1.5} fill="#4A4437" />
      <circle cx={44} cy={100} r={3} fill="#B8432F" opacity="0.8" />

      {/* floor plant on the right */}
      <g>
        <path d="M334 250 L338 214 L358 214 L362 250 Z" fill="#3A2A1C" />
        {[
          ['M348 214 Q338 190 326 176', 0],
          ['M348 214 Q352 186 346 160', 0.6],
          ['M348 214 Q362 194 360 172', 1.2],
          ['M348 214 Q330 204 318 200', 1.8],
        ].map(([d, delay], i) => (
          <motion.g key={i} animate={a({ rotate: [-3, 3] })} transition={sway(3.5 + i * 0.4, delay as number)} style={{ originX: '348px', originY: '214px' }}>
            <path d={d as string} stroke="#3E5A3A" strokeWidth="1.4" fill="none" />
            <path d={d as string} stroke="#5C7E4E" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="1 9" />
          </motion.g>
        ))}
      </g>

      {/* chair back */}
      <rect x={168} y={100} width={64} height={110} rx={10} fill="#1A1410" stroke="#2E241A" />

      {/* the interviewer */}
      <motion.g animate={a({ y: [0, -1, 0] })} transition={sway(2.2)}>
        {/* torso */}
        <path d="M156 196 Q158 160 178 152 L200 148 L222 152 Q242 160 244 196 Z" fill={SUIT} />
        <path d="M190 151 L200 176 L210 151 L205 148 L195 148 Z" fill="#E8E2D4" />
        <path d="M198 156 L202 156 L204 176 L200 182 L196 176 Z" fill="#7A2E26" />
        <path d="M178 152 L194 178 L188 154 Z" fill={SUIT_D} />
        <path d="M222 152 L206 178 L212 154 Z" fill={SUIT_D} />
        <rect x={224} y={162} width={8} height={2} fill="#E8E2D4" opacity="0.8" transform="rotate(-8 228 163)" />
        {/* neck */}
        <rect x={194} y={136} width={12} height={14} fill={SKIN_D} />
        {/* head */}
        <motion.g animate={a(head)} transition={headT} style={{ originX: '200px', originY: '142px' }}>
          <ellipse cx={200} cy={124} rx={14.5} ry={17.5} fill={SKIN} />
          <ellipse cx={185.5} cy={126} rx={2.5} ry={4} fill={SKIN_D} />
          <ellipse cx={214.5} cy={126} rx={2.5} ry={4} fill={SKIN_D} />
          <path d="M185 120 Q184 104 200 104 Q217 104 215 120 Q214 112 206 110 Q196 114 186 112 Z" fill="#3A3530" />
          <path d="M185.5 118 L186 124 M214.5 118 L214 124" stroke="#8A847A" strokeWidth="1.6" />
          {/* brows */}
          <motion.g animate={a(mood === 'shake' ? { y: [0, 1, 0] } : { y: 0 })} transition={{ duration: 0.6 }}>
            <path d="M190 118 L197 117.5 M203 117.5 L210 118" stroke="#2E2A26" strokeWidth="1.2" strokeLinecap="round" />
          </motion.g>
          {/* eyes, blinking */}
          <motion.g animate={a({ scaleY: [1, 1, 0.1, 1] })} transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.92, 0.96, 1] }} style={{ originY: '123px' }}>
            <ellipse cx={194} cy={123} rx={1.5} ry={1.6} fill="#1E1A16" />
            <ellipse cx={206} cy={123} rx={1.5} ry={1.6} fill="#1E1A16" />
          </motion.g>
          {/* glasses */}
          <g fill="none" stroke="#2A241C" strokeWidth="0.8">
            <rect x={189} y={119.5} width={9.5} height={7} rx={2} />
            <rect x={201.5} y={119.5} width={9.5} height={7} rx={2} />
            <path d="M198.5 122 L201.5 122" />
          </g>
          <path d="M200 125 L198.6 131 L201 131.4" stroke={SKIN_D} strokeWidth="0.9" fill="none" />
          {/* mouth */}
          <motion.ellipse
            cx={200}
            cy={135.5}
            rx={3.6}
            initial={{ ry: 0.5 }}
            fill="#5A2A22"
            animate={mood === 'talking' && !still ? { ry: [0.5, 1.8, 0.7, 1.4, 0.5] } : { ry: mood === 'nod' ? 0.8 : 0.5 }}
            transition={mood === 'talking' ? { duration: 0.55, repeat: Infinity } : { duration: 0.3 }}
          />
          {mood === 'nod' && <path d="M195.5 134.5 Q200 137.5 204.5 134.5" stroke="#5A2A22" strokeWidth="0.9" fill="none" />}
        </motion.g>
        {/* arms and clasped hands on the desk */}
        <path d="M160 190 Q168 176 186 178 L196 184 L192 192 Z" fill={SUIT} />
        <path d="M240 190 Q232 176 214 178 L204 184 L208 192 Z" fill={SUIT} />
        <motion.g animate={a(mood === 'talking' ? { y: [0, -2, 0, -1, 0], rotate: [0, -4, 2, 0] } : { y: 0, rotate: 0 })} transition={mood === 'talking' ? { duration: 1.6, repeat: Infinity } : { duration: 0.4 }} style={{ originX: '200px', originY: '186px' }}>
          <ellipse cx={196} cy={185} rx={6} ry={4.2} fill={SKIN} />
          <ellipse cx={204} cy={185.5} rx={6} ry={4.2} fill={SKIN_D} />
        </motion.g>
      </motion.g>

      {/* lamp light */}
      <rect x={60} y={150} width={300} height={100} fill="url(#iv-lamp)" />

      {/* desk */}
      <rect x={34} y={190} width={292} height={60} fill="url(#iv-desk)" />
      <rect x={34} y={189} width={292} height={2.2} fill={B} opacity="0.55" />
      <rect x={170} y={214} width={60} height={14} fill="#16120C" stroke={B} strokeWidth="0.6" />
      <text x={200} y={223.5} textAnchor="middle" fontSize="5.4" letterSpacing="1.4" fill={B} fontFamily="var(--font-sans), sans-serif">
        HEAD OF DESK
      </text>

      {/* papers, the top one lifting in the air from the vent */}
      <g>
        <rect x={74} y={176} width={40} height={14} fill="#CFC6B3" transform="rotate(-6 94 183)" />
        <rect x={80} y={174} width={40} height={14} fill="#E3DBC9" transform="rotate(4 100 181)" />
        <motion.g animate={a({ rotate: [0, -3, 0, -1.5, 0], y: [0, -1.5, 0] })} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} style={{ originX: '86px', originY: '188px' }}>
          <rect x={84} y={172} width={40} height={15} fill="#EFE8D8" transform="rotate(-2 104 180)" />
          {[176, 179, 182].map((y) => <line key={y} x1={88} y1={y} x2={118} y2={y - 1} stroke="#9C9381" strokeWidth="0.6" />)}
        </motion.g>
        <rect x={128} y={182} width={26} height={2} fill="#2A241C" transform="rotate(-18 141 183)" />
        <rect x={128} y={182} width={4} height={2} fill={B} transform="rotate(-18 141 183)" />
      </g>

      {/* family photo */}
      <g transform="rotate(6 268 176)">
        <rect x={254} y={162} width={28} height={24} fill="#2E2418" stroke={B} strokeWidth="0.8" />
        <rect x={257} y={165} width={22} height={18} fill="#3E4C58" />
        <circle cx={274} cy={169} r={2.5} fill="#E2C98A" opacity="0.8" />
        <rect x={257} y={177} width={22} height={6} fill="#4E5E3E" />
        {[[262, 1], [267, 1], [272, 0.7]].map(([x, s]) => (
          <g key={x}>
            <circle cx={x} cy={174 + (1 - s) * 4} r={1.6 * s} fill={SKIN} />
            <rect x={x - 1.6 * s} y={175.5 + (1 - s) * 4} width={3.2 * s} height={5 * s} fill={x === 267 ? '#7A2E26' : '#2F4A5C'} />
          </g>
        ))}
      </g>

      {/* coffee with steam */}
      <g>
        <rect x={292} y={176} width={12} height={13} rx={1.5} fill="#E3DBC9" />
        <path d="M304 179 q5 0 5 4 q0 4 -5 4" stroke="#E3DBC9" strokeWidth="1.6" fill="none" />
        {[0, 1.3].map((d, i) => (
          <motion.path
            key={i}
            d={`M${296 + i * 4} 174 q-3 -5 0 -9 q3 -4 0 -9`}
            stroke="#D9D0BF"
            strokeWidth="0.8"
            fill="none"
            animate={a({ opacity: [0, 0.5, 0], y: [2, -6] })}
            transition={{ duration: 2.6, repeat: Infinity, delay: d, ease: 'easeOut' }}
          />
        ))}
      </g>

      {/* desk phone with a blinking line light */}
      <g>
        <path d="M222 186 L248 186 L246 178 L224 178 Z" fill="#1A1A1A" />
        <rect x={226} y={174} width={18} height={4} rx={2} fill="#222" />
        <motion.circle cx={244} cy={182} r={1} fill="#C9A961" animate={a({ opacity: [1, 0.1, 1] })} transition={loop(1.1)} />
      </g>
    </svg>
  );
}
