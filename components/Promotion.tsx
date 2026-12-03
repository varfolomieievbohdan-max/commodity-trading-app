'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Hanko } from './Hanko';
import { RANKS, earnedRank } from '@/lib/ranks';
import { markRankSeen, useHydrated, useProgress } from '@/lib/progress';

/** Shows the promotion moment wherever the player earns it (office, lesson result, interview result). */
export function PromotionGate() {
  const p = useProgress();
  const ready = useHydrated();
  const rank = earnedRank(p);
  const show = ready && !p.demo && rank > p.rank;
  return <AnimatePresence>{show && <Promotion rank={rank} onClose={() => markRankSeen(rank)} />}</AnimatePresence>;
}

export function Promotion({ rank, onClose }: { rank: number; onClose: () => void }) {
  const r = RANKS[rank - 1];
  const seat = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    seat.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <motion.div
      className="fixed inset-y-0 left-1/2 z-40 flex w-full max-w-[430px] -translate-x-1/2 flex-col items-center justify-center gap-6 bg-ink/95 px-8 text-center backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="promotion-title"
    >
      <span className="label text-brass">Promotion</span>
      <Hanko size={88} text="昇進" stamp delay={0.35} />
      <motion.h2
        id="promotion-title"
        className="m-0 font-serif text-[40px] font-medium leading-[1.05]"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        {r.title}
      </motion.h2>
      <motion.p className="m-0 max-w-[280px] text-sm leading-relaxed text-paper" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }}>
        Rank {r.n} of 5. {r.scope}.
      </motion.p>
      <motion.button
        ref={seat}
        type="button"
        onClick={onClose}
        whileTap={{ scale: 0.98 }}
        className="mt-4 h-[54px] w-full rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        TAKE YOUR NEW SEAT
      </motion.button>
    </motion.div>
  );
}
