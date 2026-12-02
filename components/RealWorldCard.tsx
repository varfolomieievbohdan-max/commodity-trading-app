'use client';

import { motion } from 'framer-motion';
import type { Extra } from '@/lib/extras';
import { FIGURES } from './Figures';

const LABEL: Record<Extra['kind'], string> = {
  figure: 'Picture it',
  case: 'Real world',
  number: 'By the numbers',
  math: 'Desk math',
  table: 'Cheat sheet',
  example: 'On the desk',
};

/** The companion card under a briefing point: a picture, a real case, a number or some desk math. */
export function RealWorldCard({ extra }: { extra: Extra }) {
  const Fig = extra.kind === 'figure' ? FIGURES[extra.figure] : undefined;
  return (
    <motion.aside
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.22, type: 'spring', stiffness: 260, damping: 28 }}
      className="relative flex flex-col gap-3 rounded-[2px] border border-line2 bg-panel p-5 pl-6"
    >
      <span className="absolute inset-y-4 left-0 w-[2px] bg-brass/70" aria-hidden />
      <span className="label text-brass">{LABEL[extra.kind]}</span>
      {extra.kind === 'number' && <span className="font-serif text-[44px] leading-none text-cream">{extra.value}</span>}
      <span className="font-serif text-[21px] leading-tight text-cream">{extra.title}</span>
      {Fig && (
        <motion.div className="w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.5 }} role="img" aria-label={extra.title}>
          <Fig />
        </motion.div>
      )}
      {(extra.kind === 'math' || extra.kind === 'table' || extra.kind === 'example') && (
        <dl className="m-0 flex flex-col">
          {extra.rows.map(([k, v], i) => (
            <div key={i} className={`grid grid-cols-[minmax(0,42%)_1fr] gap-4 py-1.5 text-sm ${i ? 'border-t border-line' : ''}`}>
              <dt className="text-muted">{k}</dt>
              <dd className={`m-0 tabular-nums ${extra.kind === 'math' ? 'text-right' : ''} ${v.startsWith('−') ? 'text-[#D98C7A]' : 'text-cream'}`}>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="m-0 text-[14px] leading-[1.55] text-paper">{extra.body}</p>
      {extra.source && <span className="text-[11px] text-dim">Source: {extra.source}</span>}
    </motion.aside>
  );
}
