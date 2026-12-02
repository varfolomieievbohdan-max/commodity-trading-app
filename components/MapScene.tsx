'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useId } from 'react';
import raw from '@/data/map/world.json';

/** World map data, pre-projected (Natural Earth, 1000 x 520) by scripts/gen-map.mjs. */
const MAP = raw as { W: number; H: number; land: string; sphere: string; graticule: string; ports: Record<string, [number, number]>; routes: Record<string, string> };

export type PortId = keyof typeof MAP.ports & string;
export type RouteId = keyof typeof MAP.routes & string;

export interface Camera {
  /** Map point to centre on, in map units. */
  x: number;
  y: number;
  zoom: number;
}

export interface ShipOnMap {
  id: string;
  route: RouteId;
  /** Seconds for one full voyage at screen speed. */
  dur: number;
  /** Start offset, 0-1 of the voyage. */
  at?: number;
  /** The player's own cargo is drawn brighter, with a wake. */
  mine?: boolean;
  loop?: boolean;
}

interface Props {
  camera: Camera;
  ports?: { id: PortId; label: string; hi?: boolean; side?: 'left' | 'right' }[];
  routes?: { id: RouteId; hi?: boolean; dim?: boolean }[];
  ships?: ShipOnMap[];
  /** Tilt in degrees: 0 is flat, ~40 gives the Google Maps 3D feel. */
  tilt?: number;
  height?: number;
}

const B = '#C9A961';
const C = '#F2EBDD';
const R = '#B8432F';
const VIEW_W = 1000;
const VIEW_H = 520;

/**
 * The trading map: a tilted, softly lit world with ports, sea routes and ships under way.
 * Same dark palette as the office. The camera glides between points of interest.
 */
export function MapScene({ camera, ports = [], routes = [], ships = [], tilt = 42, height = 360 }: Props) {
  const uid = useId().replace(/:/g, '');
  const still = useReducedMotion();
  // Text is stretched vertically to offset the tilt's foreshortening, so labels read normally.
  const lift = 1 / Math.cos((tilt * Math.PI) / 180);
  const k = camera.zoom;
  const tx = VIEW_W / 2 - camera.x * k;
  const ty = VIEW_H / 2 - camera.y * k;
  const label = 11 / Math.sqrt(k);

  return (
    <div className="relative w-full overflow-hidden bg-[#07090B]" style={{ height, perspective: 900 }}>
      {/* sky glow at the horizon */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-[#1A1712] via-[#0E0D0B] to-transparent" />
      <div
        className="absolute left-1/2 top-[46%] w-[160%]"
        style={{ transform: `translate(-50%, -50%) rotateX(${tilt}deg)`, transformOrigin: '50% 50%', aspectRatio: `${VIEW_W} / ${VIEW_H}` }}
      >
        <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="h-full w-full" aria-hidden>
          <defs>
            <radialGradient id={`sea-${uid}`} cx="62%" cy="30%" r="80%">
              <stop offset="0" stopColor="#14202A" />
              <stop offset="0.55" stopColor="#0C141B" />
              <stop offset="1" stopColor="#07090B" />
            </radialGradient>
            <linearGradient id={`land-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0" stopColor="#2A261D" />
              <stop offset="1" stopColor="#17150F" />
            </linearGradient>
            <filter id={`glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.4" />
            </filter>
            <filter id={`shadow-${uid}`} x="-10%" y="-10%" width="120%" height="130%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <motion.g initial={false} animate={{ x: tx, y: ty, scale: k }} transition={{ type: 'spring', stiffness: 40, damping: 18 }} style={{ originX: 0, originY: 0 }}>
            <rect x={-VIEW_W} y={-VIEW_H} width={VIEW_W * 3} height={VIEW_H * 3} fill={`url(#sea-${uid})`} />
            <path d={MAP.graticule} fill="none" stroke="#1B2630" strokeWidth={0.5 / k} />
            {/* land: a soft drop shadow, the landmass, then a brass coastline */}
            <path d={MAP.land} fill="#000" opacity={0.55} transform="translate(1.5 3)" filter={`url(#shadow-${uid})`} />
            <path d={MAP.land} fill={`url(#land-${uid})`} />
            <path d={MAP.land} fill="none" stroke={B} strokeOpacity={0.35} strokeWidth={0.6 / k} />

            {routes.map((r) => (
              <g key={r.id}>
                {r.hi && <path d={MAP.routes[r.id]} fill="none" stroke={B} strokeWidth={3 / k} opacity={0.35} filter={`url(#glow-${uid})`} />}
                <path
                  d={MAP.routes[r.id]}
                  fill="none"
                  stroke={r.hi ? B : '#6E675A'}
                  strokeOpacity={r.dim ? 0.35 : 0.9}
                  strokeWidth={(r.hi ? 1.4 : 0.9) / k}
                  strokeDasharray={`${4 / k} ${3 / k}`}
                >
                  {!still && r.hi && <animate attributeName="stroke-dashoffset" from="0" to={-14 / k} dur="1.2s" repeatCount="indefinite" />}
                </path>
              </g>
            ))}

            {ships.map((s) => (
              <Ship key={s.id} ship={s} k={k} still={!!still} />
            ))}

            {ports.map((p) => {
              const [x, y] = MAP.ports[p.id];
              const right = p.side !== 'left';
              return (
                <g key={p.id} transform={`translate(${x} ${y})`}>
                  {p.hi && !still && (
                    <motion.circle r={4 / k} fill="none" stroke={B} strokeWidth={0.8 / k} animate={{ r: [4 / k, 11 / k], opacity: [0.8, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }} />
                  )}
                  <circle r={(p.hi ? 3 : 2.2) / k} fill={p.hi ? B : C} opacity={p.hi ? 1 : 0.8} />
                  <g transform={`scale(1 ${lift})`}>
                    <text
                      x={(right ? 6 : -6) / k}
                      y={3.5 / k}
                      textAnchor={right ? 'start' : 'end'}
                      fontSize={label}
                      fill={p.hi ? C : '#A79F8F'}
                      fontFamily="var(--font-sans), sans-serif"
                      letterSpacing="0.04em"
                      style={{ paintOrder: 'stroke', stroke: '#07090B', strokeWidth: 3 / k }}
                    >
                      {p.label}
                    </text>
                  </g>
                </g>
              );
            })}
          </motion.g>
        </svg>
      </div>
      {/* soft light: warm key from the top right, vignette at the edges */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_10%,rgba(226,201,138,0.10),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_45%,rgba(0,0,0,0.75)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}

function Ship({ ship, k, still }: { ship: ShipOnMap; k: number; still: boolean }) {
  const d = MAP.routes[ship.route];
  const s = (ship.mine ? 1.25 : 0.9) / k;
  const begin = `-${(ship.at ?? 0) * ship.dur}s`;
  return (
    <g>
      <g>
        {/* wake */}
        {ship.mine && <path d="M-10 0 L-2 -1.4 L-2 1.4 Z" transform={`scale(${s})`} fill={C} opacity={0.25} />}
        {/* hull, pointing along the route */}
        <path d="M5 0 L1.5 -2 L-4 -2 L-4 2 L1.5 2 Z" transform={`scale(${s})`} fill={ship.mine ? B : '#8C8577'} stroke="#07090B" strokeWidth={0.4} />
        {ship.mine && <circle r={7 * s} fill={B} opacity={0.12} />}
        {!still && <animateMotion dur={`${ship.dur}s`} begin={begin} repeatCount={ship.loop === false ? 1 : 'indefinite'} fill="freeze" rotate="auto" path={d} />}
      </g>
    </g>
  );
}

export const MAP_PORTS = MAP.ports;
