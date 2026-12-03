'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { Progress } from '@/lib/progress';

const LOOP: [string, string][] = [
  ['Read', 'A lesson is a few short points, each with a real-world card.'],
  ['Check', 'One or two quick questions after each point, then a recap.'],
  ['Review', 'Misses come back the same day; right answers return later so they stick.'],
  ['Interview', 'Finish a room and the Head of Desk quizzes you on everything so far.'],
  ['Promotion', 'Lessons plus interview offers move you up: Intern to Junior Trader.'],
];

const TRACKS: { id: Progress['track']; title: string; line: string }[] = [
  { id: 'ta', title: 'Trader Assistant', line: 'Prices, deals, hedges and the P&L, next to the trader.' },
  { id: 'ops', title: 'Operator', line: 'Ships, documents, payments and getting the cargo delivered.' },
  { id: null, title: 'Not sure yet', line: 'You will see both. Most people learn both sides anyway.' },
];

/** First-run sheet: how a shift works, then which seat you are aiming for. */
export function Onboarding({ onDone, onClose }: { onDone: (track: Progress['track']) => void; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, step]);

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
        <div className="mb-4 flex gap-1.5" aria-hidden>
          {[0, 1].map((i) => (
            <span key={i} className={`h-[3px] w-6 rounded-full ${i <= step ? 'bg-brass' : 'bg-line2'}`} />
          ))}
        </div>
        <AnimatePresence mode="wait">
          {step === 0 ? (
            <motion.div key="loop" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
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
              <button ref={first} type="button" onClick={() => setStep(1)} className="mt-6 h-[54px] w-full rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink">
                NEXT
              </button>
            </motion.div>
          ) : (
            <motion.div key="track" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <span className="label text-brass">Your goal</span>
              <h2 id="onb-title" className="mb-4 mt-2 font-serif text-[28px] leading-tight text-cream">
                Which seat are you aiming for?
              </h2>
              <div className="flex flex-col gap-2.5">
                {TRACKS.map((t, i) => (
                  <motion.button
                    key={t.title}
                    ref={i === 0 ? first : undefined}
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={() => onDone(t.id)}
                    className="flex flex-col gap-1 border border-line3 p-4 text-left"
                  >
                    <span className="text-[15px] text-cream">{t.title}</span>
                    <span className="text-[13px] text-muted">{t.line}</span>
                  </motion.button>
                ))}
              </div>
              <p className="mb-0 mt-4 text-xs text-dim">Your first lesson starts right after. You can change this later on your profile.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
