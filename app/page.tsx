'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Onboarding } from '@/components/Onboarding';
import { Hanko } from '@/components/Hanko';
import { useDoor } from '@/components/DoorTransition';
import { startCareer, useHydrated, useProgress } from '@/lib/progress';

const rise = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
});

export default function Welcome() {
  const openDoor = useDoor();
  const p = useProgress();
  const ready = useHydrated();
  const returning = ready && p.started;

  const [onboarding, setOnboarding] = useState(false);
  const go = () => {
    if (!returning) return setOnboarding(true);
    startCareer();
    openDoor('/office/', 'The Office');
  };
  const begin = (track: Parameters<typeof startCareer>[0]) => {
    startCareer(track);
    setOnboarding(false);
    openDoor('/lesson/1.1/', 'Your first lesson');
  };

  return (
    <main className="grid-paper relative flex min-h-dvh flex-col items-center justify-between overflow-hidden px-7 pb-10 pt-14">
      <motion.span
        className="absolute right-[22px] top-[120px] font-jp text-[13px] tracking-[0.5em] text-[#5E584C] [writing-mode:vertical-rl]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1.2 }}
      >
        取引帳
      </motion.span>

      <motion.div {...rise(0)} className="flex gap-[18px] text-[11px] tracking-[0.24em] text-muted">
        <span>GENEVA</span>
        <span className="text-brass">·</span>
        <span>HOUSTON</span>
      </motion.div>

      <div className="flex flex-col items-center gap-[22px] text-center">
        <Hanko size={64} stamp delay={0.9} />
        <motion.h1 {...rise(1)} className="m-0 font-serif text-[68px] font-medium leading-[0.92] tracking-[-0.01em]">
          The
          <br />
          Trader&apos;s
          <br />
          Book
        </motion.h1>
        <motion.div {...rise(2)} className="flex items-center gap-3">
          <motion.div className="h-px w-8 origin-right bg-brass" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.6, duration: 0.6 }} />
          <span className="text-[11.5px] tracking-[0.3em] text-brass">EST. 2026</span>
          <motion.div className="h-px w-8 origin-left bg-brass" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.6, duration: 0.6 }} />
        </motion.div>
        <motion.p {...rise(3)} className="m-0 max-w-[290px] font-serif text-[22px] italic leading-[1.3] text-paper">
          Learn physical commodity trading, one shift at a time.
        </motion.p>
      </div>

      <motion.div {...rise(4)} className="flex w-full flex-col gap-3.5">
        <motion.button
          type="button"
          onClick={go}
          whileTap={{ scale: 0.98 }}
          className="flex h-14 items-center justify-center rounded-[2px] bg-cream text-[15px] font-semibold tracking-[0.08em] text-ink"
        >
          {returning ? 'BACK TO THE DESK' : 'START YOUR FIRST SHIFT'}
        </motion.button>
        <p className="py-3 text-center text-[13px] text-muted">
          {returning ? `${p.xp} XP on the books` : 'Your progress stays on this device.'}
        </p>
      </motion.div>
      <AnimatePresence>{onboarding && <Onboarding onDone={begin} onClose={() => setOnboarding(false)} />}</AnimatePresence>
    </main>
  );
}
