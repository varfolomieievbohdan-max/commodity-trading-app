'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

const LOOP: [string, string][] = [
  ['Read', 'A lesson is a few short points, each with a real-world card.'],
  ['Check', 'One or two quick questions after each point, then a recap.'],
  ['Review', 'Misses come back the same day; right answers return later so they stick.'],
  ['Interview', 'Finish a room and the Head of Desk quizzes you on everything so far.'],
  ['Promotion', 'Lessons plus interview offers move you up: Intern to Junior Trader.'],
];

/** Shown once, as the first lesson opens: how a shift works. */
export function Onboarding({ onClose }: { onClose: () => void }) {
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="onb-title"
        className="w-full max-w-[430px] border-t border-line3 bg-panel px-6 pb-9 pt-6"
        initial={{ y: 60 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
            <div>
              <span className="label text-brass">How a shift works</span>
              <h2 id="onb-title" className="mb-4 mt-2 font-serif text-[28px] leading-tight text-cream">
                Five minutes at a time
              </h2>
              <ol className="m-0 flex list-none flex-col gap-3 p-0">
                {LOOP.map(([k, v], i) => (
                  <li key={k} className="flex gap-3">
                    <span className="w-5 shrink-0 font-serif text-lg leading-none text-brass">{i + 1}</span>
                    <span className="text-[14px] leading-snug text-paper">
                      <span className="text-cream">{k}.</span> {v}
                    </span>
                  </li>
                ))}
              </ol>
              <button ref={first} type="button" onClick={onClose} className="mt-6 h-[54px] w-full rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink">
                START THE LESSON
              </button>
            </div>
      </motion.div>
    </motion.div>
  );
}
