'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Bar } from '@/components/Bar';
import { BottomNav } from '@/components/BottomNav';
import { Hanko } from '@/components/Hanko';
import { RANKS, TOP_RANK, earnedRank, nextRankNeeds } from '@/lib/ranks';
import { useHydrated, useProgress } from '@/lib/progress';

export default function Career() {
  const p = useProgress();
  const ready = useHydrated();
  const rank = ready ? earnedRank(p) : 1;
  const needs = ready ? nextRankNeeds(p) : [];
  const ladder = [...RANKS].reverse();
  const hereRef = useRef<HTMLDivElement>(null);
  // The ladder runs top rank first; bring your own card (and what it needs) into view.
  useEffect(() => {
    if (ready) hereRef.current?.scrollIntoView({ block: 'center' });
  }, [ready]);

  return (
    <main className="flex min-h-dvh flex-col px-6 pb-28 pt-12">
      <Link href="/office/" className="w-fit py-3 text-xs tracking-[0.16em] text-muted">
        ← OFFICE
      </Link>
      <h1 className="mb-1 mt-3 font-serif text-[38px] font-medium leading-none">Career Ladder</h1>
      <p className="mb-7 text-[13px] text-muted">Each rank asks what that seat is responsible for.</p>

      <ol className="flex flex-col">
        {ladder.map((r, i) => {
          const here = r.n === rank;
          const later = r.n > TOP_RANK;
          const next = r.n === rank + 1 && !later;
          const past = r.n < rank;
          return (
            <motion.li
              key={r.n}
              className="flex gap-4"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + (ladder.length - i) * 0.07 }}
            >
              <div className="flex flex-col items-center">
                <div className={`h-3 w-3 rounded-full ${here || past ? 'bg-brass' : next ? 'border-[1.5px] border-brass' : 'border-[1.5px] border-[#4A4437]'}`} />
                {r.n !== 1 && <div className={`w-px grow ${past || here || next ? 'bg-brass' : 'bg-[#2E2C27]'}`} />}
              </div>
              {here ? (
                <div ref={hereRef} className="mb-5 flex grow flex-col gap-2 rounded-[2px] border border-brass bg-panel2 p-3.5">
                  <span className="text-[11px] tracking-[0.18em] text-brass">RANK {r.n} · YOU ARE HERE</span>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl">{r.title}</span>
                    <Hanko />
                  </div>
                  <span className="text-xs text-muted">{r.scope}</span>
                  {needs.map((n) => (
                    <div key={n.label} className="mt-1 flex flex-col gap-1.5">
                      <Bar value={n.done / n.need} />
                      <span className="text-[11px] text-muted">
                        {n.href ? (
                          <Link href={n.href} className="text-paper underline decoration-line3 underline-offset-4">
                            {n.label}
                          </Link>
                        ) : (
                          n.label
                        )}
                        : {n.done} of {n.need}{rank < TOP_RANK ? ' to promotion' : ''}
                      </span>
                      {n.hint && (n.done < n.need || rank >= TOP_RANK) && <span className="text-[11px] text-dim">{n.hint}</span>}
                    </div>
                  ))}
                  {rank >= TOP_RANK && <span className="text-[11px] text-muted">The top rank for now.</span>}
                </div>
              ) : (
                <div className={`flex flex-col gap-1 pb-[22px] ${next ? '' : 'text-dim'}`}>
                  <span className={`text-[11px] tracking-[0.18em] ${next ? 'text-brass' : ''}`}>
                    RANK {r.n}
                    {later ? ' · COMING LATER' : next ? ' · NEXT' : past ? ' · DONE' : ''}
                  </span>
                  <span className="font-serif text-[22px]">{r.title}</span>
                  <span className={`text-xs ${next ? 'text-muted' : ''}`}>
                    {r.scope}
                    {r.n === 2 && next ? '. Finish half of each and earn one interview offer to reach Rank 3.' : ''}
                  </span>
                </div>
              )}
            </motion.li>
          );
        })}
      </ol>
      <BottomNav />
    </main>
  );
}
