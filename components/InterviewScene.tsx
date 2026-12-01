'use client';

/* The interview office: a Head of Desk behind his desk, a sea window with ships passing, a ticking clock.
   Everything loops gently. `mood` drives the interviewer: talking, a nod for a right answer, a shake for a wrong one. */

import { motion, useReducedMotion, type TargetAndTransition } from 'framer-motion';
import { useEffect, useState } from 'react';

export type Mood = 'idle' | 'talking' | 'nod' | 'shake';

const B = '#C9A961';
const C = '#F2EBDD';
const SKIN = '#C08E6A';
const SKIN_D = '#9E7050';
const SUIT = '#252A33';
const SUIT_D = '#1A1E26';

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

      {/* lamp light */}
      <rect x={60} y={150} width={300} height={100} fill="url(#iv-lamp)" />

      {/* oxblood leather wingback with brass studs */}
      <path d="M160 206 L160 112 Q160 92 200 90 Q240 92 240 112 L240 206 Z" fill="#3E1714" stroke="#2A0F0C" />
      <path d="M160 112 Q150 116 150 140 L152 206 L162 206 Z M240 112 Q250 116 250 140 L248 206 L238 206 Z" fill="#33120F" />
      {Array.from({ length: 13 }, (_, i) => {
        const t = i / 12;
        const x = 163 + t * 74;
        const y = 104 - Math.sin(t * Math.PI) * 9;
        return <circle key={i} cx={x} cy={y} r={0.75} fill={B} opacity="0.8" />;
      })}

      {/* the interviewer: leaning back, shoulders square, fingers steepled */}
      <g transform="translate(200 200) scale(1.1) translate(-200 -200)">
        <motion.g animate={a({ y: [0, -0.9, 0] })} transition={sway(2.6)}>
          {/* jacket: charcoal pinstripe */}
          <path d="M146 200 Q146 158 172 149 L200 145 L228 149 Q254 158 254 200 Z" fill={SUIT} />
          <g stroke="#8A8F9A" strokeWidth="0.35" opacity="0.28">
            {[156, 164, 172, 180, 220, 228, 236, 244].map((x) => <line key={x} x1={x} y1={154} x2={x + (x < 200 ? -2 : 2)} y2={200} />)}
          </g>
          {/* waistcoat */}
          <path d="M184 152 L200 186 L216 152 L216 200 L184 200 Z" fill="#191D24" />
          {[188, 194].map((y) => <circle key={y} cx={200} cy={y} r={0.9} fill={B} />)}
          {/* shirt and silk tie */}
          <path d="M189 149 L200 172 L211 149 L206 145 L194 145 Z" fill="#F4F0E6" />
          <path d="M194 145 L191 153 L198 150 Z M206 145 L209 153 L202 150 Z" fill="#E4DED0" />
          <path d="M197.2 150 L202.8 150 L201.8 154 L198.2 154 Z" fill="#5E1A1E" />
          <path d="M198.2 154 L201.8 154 L203.2 176 L200 181 L196.8 176 Z" fill="#6E1F24" />
          {[158, 164, 170, 176].map((y) => <line key={y} x1={197.3} y1={y + 1.5} x2={202.7} y2={y - 1} stroke={B} strokeWidth="0.5" opacity="0.7" />)}
          {/* peaked lapels */}
          <path d="M172 149 L194 147 L186 158 L195 182 L178 160 L170 152 Z" fill={SUIT_D} />
          <path d="M228 149 L206 147 L214 158 L205 182 L222 160 L230 152 Z" fill={SUIT_D} />
          <circle cx={177} cy={156} r={1} fill={B} />
          {/* silk pocket square */}
          <path d="M219 165 L227 163 L226 167 L224 165.5 L222 167.5 L220.5 166 Z" fill="#E2C98A" />
          <rect x={218.5} y={166.5} width={10} height={1} fill="#141820" transform="rotate(-6 223 167)" />
          {/* neck */}
          <path d="M193 133 L207 133 L208 146 L192 146 Z" fill={SKIN_D} />
          {/* head, chin up */}
          <motion.g animate={a(head)} transition={headT} style={{ originX: '200px', originY: '142px' }}>
            <path d="M185.5 118 Q185 102 200 101 Q215 102 214.5 118 L214 130 Q212 140 200 142 Q188 140 186 130 Z" fill={SKIN} />
            <path d="M188 132 Q192 141 200 142 Q208 141 212 132 Q208 138 200 139 Q192 138 188 132 Z" fill={SKIN_D} opacity="0.55" />
            <ellipse cx={185} cy={123} rx={2.4} ry={3.8} fill={SKIN_D} />
            <ellipse cx={215} cy={123} rx={2.4} ry={3.8} fill={SKIN_D} />
            {/* swept-back silver hair */}
            <path d="M184.5 120 Q182 100 200 97.5 Q219 99 215.5 120 Q214.5 108 207 105 Q198 103 190 107 Q186 111 184.5 120 Z" fill="#B9B4AA" />
            <path d="M188 106 Q198 99 212 105 M187 110 Q199 103 213 109" stroke="#8E897F" strokeWidth="0.6" fill="none" />
            {/* brows: one slightly raised, sure of himself */}
            <motion.g animate={a(mood === 'shake' ? { y: [0, 1, 0] } : { y: 0 })} transition={{ duration: 0.6 }}>
              <path d="M189.5 116.5 L197 116.8 M203 116 L210.5 114.6" stroke="#5E5850" strokeWidth="1.3" strokeLinecap="round" />
            </motion.g>
            <motion.g animate={a({ scaleY: [1, 1, 0.1, 1] })} transition={{ duration: 4.6, repeat: Infinity, times: [0, 0.92, 0.96, 1] }} style={{ originY: '121px' }}>
              <ellipse cx={193.5} cy={121} rx={1.6} ry={1.3} fill="#1E1A16" />
              <ellipse cx={206.5} cy={121} rx={1.6} ry={1.3} fill="#1E1A16" />
            </motion.g>
            <path d="M200 122 L198.4 129 L201.2 129.5" stroke={SKIN_D} strokeWidth="0.9" fill="none" />
            {/* mouth: a half smile at rest */}
            {mood === 'talking' ? (
              <motion.ellipse cx={200} cy={134} rx={3.6} initial={{ ry: 0.5 }} fill="#5A2A22" animate={still ? { ry: 0.8 } : { ry: [0.5, 1.7, 0.7, 1.3, 0.5] }} transition={{ duration: 0.55, repeat: Infinity }} />
            ) : (
              <path d={mood === 'shake' ? 'M196 134.8 L204 134.8' : 'M195.5 133.6 Q199 135.4 204.8 132.6'} stroke="#5A2A22" strokeWidth="1.1" strokeLinecap="round" fill="none" />
            )}
          </motion.g>
          {/* forearms on the desk, fingers steepled */}
          <path d="M150 198 Q156 178 182 176 L192 182 L186 196 Z" fill={SUIT} />
          <path d="M250 198 Q244 178 218 176 L208 182 L214 196 Z" fill={SUIT} />
          <rect x={186} y={177} width={5} height={3.4} fill="#F4F0E6" transform="rotate(30 188 178)" />
          <rect x={209} y={177} width={5} height={3.4} fill="#F4F0E6" transform="rotate(-30 212 178)" />
          <circle cx={189} cy={180.5} r={0.9} fill={B} />
          <circle cx={211} cy={180.5} r={0.9} fill={B} />
          {/* gold watch */}
          <rect x={212.5} y={175} width={4.5} height={4.5} rx={1} fill={B} transform="rotate(-30 214.7 177.2)" />
          <motion.g
            animate={a(mood === 'talking' ? { y: [0, -1.5, 0, -0.8, 0], rotate: [0, -3, 2, 0] } : { y: 0, rotate: 0 })}
            transition={mood === 'talking' ? { duration: 1.8, repeat: Infinity } : { duration: 0.4 }}
            style={{ originX: '200px', originY: '182px' }}
          >
            <path d="M191 183 Q192 174 199.5 166 L200.5 167 Q196 176 197 184 Z" fill={SKIN} />
            <path d="M209 183 Q208 174 200.5 166 L199.5 167 Q204 176 203 184 Z" fill={SKIN_D} />
            <path d="M191 182 Q193 186 197 184.5 M209 182 Q207 186 203 184.5" stroke={SKIN_D} strokeWidth="1.4" fill="none" strokeLinecap="round" />
            <circle cx={195.6} cy={178} r={0.8} fill={B} />
          </motion.g>
        </motion.g>
      </g>

      {/* desk */}
      <rect x={34} y={190} width={292} height={60} fill="url(#iv-desk)" />
      <rect x={34} y={189} width={292} height={2.2} fill={B} opacity="0.55" />
      <rect x={40} y={196} width={280} height={50} fill="none" stroke="#5A4026" strokeWidth="0.8" />
      <rect x={168} y={212} width={64} height={15} fill="#B8975A" stroke="#E2C98A" strokeWidth="0.6" />
      <text x={200} y={222.2} textAnchor="middle" fontSize="5.4" letterSpacing="1.4" fill="#2A1F12" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        HEAD OF DESK
      </text>

      <path d="M150 191 L250 191 L246 195 L154 195 Z" fill="#24402E" />

      {/* papers, the top one lifting in the air from the vent */}
      <g>
        <rect x={74} y={176} width={40} height={14} fill="#CFC6B3" transform="rotate(-6 94 183)" />
        <rect x={80} y={174} width={40} height={14} fill="#E3DBC9" transform="rotate(4 100 181)" />
        <motion.g animate={a({ rotate: [0, -3, 0, -1.5, 0], y: [0, -1.5, 0] })} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} style={{ originX: '86px', originY: '188px' }}>
          <rect x={84} y={172} width={40} height={15} fill="#EFE8D8" transform="rotate(-2 104 180)" />
          {[176, 179, 182].map((y) => <line key={y} x1={88} y1={y} x2={118} y2={y - 1} stroke="#9C9381" strokeWidth="0.6" />)}
        </motion.g>
        <rect x={114} y={185} width={24} height={2} fill="#141414" transform="rotate(-14 126 186)" />
        <rect x={130} y={185} width={8} height={2} fill={B} transform="rotate(-14 126 186)" />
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

      {/* crystal decanter and a tumbler, catching the light */}
      <g>
        <path d="M44 189 L44 172 Q44 166 50 164 L50 158 L56 158 L56 164 Q62 166 62 172 L62 189 Z" fill="#9C7A4A" opacity="0.35" stroke="#D9D0BF" strokeWidth="0.6" />
        <path d="M45 189 L45 178 L61 178 L61 189 Z" fill="#8A5A26" opacity="0.6" />
        <rect x={49.5} y={154} width={7} height={4} rx={1.5} fill="#D9D0BF" opacity="0.7" />
        <path d="M66 189 L67 179 L76 179 L77 189 Z" fill="#9C7A4A" opacity="0.3" stroke="#D9D0BF" strokeWidth="0.6" />
        <rect x={67} y={184} width={9} height={4.5} fill="#8A5A26" opacity="0.6" />
        <motion.rect x={47} y={167} width={1.6} height={16} fill="#FFFFFF" animate={a({ opacity: [0, 0.7, 0] })} transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2 }} />
      </g>

      {/* brass sconces either side of the window */}
      {[58, 344].map((x, i) => (
        <g key={x}>
          <motion.circle cx={x} cy={58} r={16} fill="url(#iv-sun)" opacity="0.35" animate={a({ opacity: [0.3, 0.42, 0.3] })} transition={sway(3, i)} />
          <path d={`M${x - 4} 66 L${x + 4} 66 L${x + 3} 56 L${x - 3} 56 Z`} fill="#E2C98A" opacity="0.85" />
          <rect x={x - 1} y={66} width={2} height={6} fill={B} />
        </g>
      ))}
    </svg>
  );
}
