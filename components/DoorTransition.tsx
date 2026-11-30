'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

type Phase = 'idle' | 'closing' | 'closed' | 'opening';
const DoorCtx = createContext<(href: string, label?: string) => void>(() => {});

/** `openDoor(href, label)`: shoji panels slide shut, the page changes behind them, they slide open. */
export const useDoor = () => useContext(DoorCtx);

export function DoorProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const [label, setLabel] = useState('');
  const target = useRef<string | null>(null);
  const fromPath = useRef(pathname);

  const openDoor = useCallback(
    (href: string, l = '') => {
      if (reduce) return router.push(href);
      if (phase !== 'idle') return;
      router.prefetch(href);
      target.current = href;
      fromPath.current = pathname;
      setLabel(l);
      setPhase('closing');
    },
    [phase, pathname, reduce, router],
  );

  // Once the new page is behind the closed doors, let it breathe for a beat, then open.
  useEffect(() => {
    if (phase !== 'closed') return;
    const arrived = pathname !== fromPath.current;
    const t = setTimeout(() => setPhase('opening'), arrived ? 220 : 1600);
    return () => clearTimeout(t);
  }, [phase, pathname]);

  const shut = phase === 'closing' || phase === 'closed';
  const ease = shut ? [0.65, 0, 0.35, 1] : [0.16, 1, 0.3, 1];
  const duration = shut ? 0.46 : 0.75;

  return (
    <DoorCtx.Provider value={openDoor}>
      {children}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-y-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 overflow-hidden"
        style={{ visibility: phase === 'idle' ? 'hidden' : 'visible', pointerEvents: phase === 'idle' ? 'none' : 'auto' }}
      >
        <motion.div
          className="shoji absolute inset-y-0 left-0 w-1/2 border-r border-brass/80"
          initial={false}
          animate={{ x: shut ? '0%' : '-101%' }}
          transition={{ duration, ease }}
          onAnimationComplete={() => {
            if (phase === 'closing') {
              setPhase('closed');
              if (target.current) router.push(target.current);
            } else if (phase === 'opening') setPhase('idle');
          }}
        >
          <div className="absolute right-3 top-1/2 h-14 w-1.5 -translate-y-1/2 rounded-full border border-brass/60" />
        </motion.div>
        <motion.div
          className="shoji absolute inset-y-0 right-0 w-1/2 border-l border-brass/80"
          initial={false}
          animate={{ x: shut ? '0%' : '101%' }}
          transition={{ duration, ease }}
        >
          <div className="absolute left-3 top-1/2 h-14 w-1.5 -translate-y-1/2 rounded-full border border-brass/60" />
        </motion.div>
        <motion.div
          className="absolute inset-x-0 top-[38%] flex flex-col items-center gap-3 text-center"
          initial={false}
          animate={{ opacity: phase === 'closed' ? 1 : 0, y: phase === 'closed' ? 0 : 6 }}
          transition={{ duration: 0.25 }}
        >
          <span className="rounded-[3px] bg-ink px-3 py-1 font-serif text-[30px] leading-none text-cream">{label}</span>
          <span className="label bg-ink px-2 text-brass">Stepping in</span>
        </motion.div>
      </div>
    </DoorCtx.Provider>
  );
}
