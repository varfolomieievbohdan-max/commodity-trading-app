'use client';

import { motion, useReducedMotion } from 'framer-motion';

/** The red "TB" seal. `stamp` plays a press-down animation. */
export function Hanko({ size = 30, text = 'TB', stamp = false, delay = 0 }: { size?: number; text?: string; stamp?: boolean; delay?: number }) {
  const reduce = useReducedMotion();
  const fs = Math.round(size * (text.length > 2 ? 0.3 : 0.42));
  return (
    <motion.span
      className="inline-flex shrink-0 items-center justify-center font-serif font-semibold text-hanko"
      style={{ width: size, height: size, border: `${Math.max(1.5, size / 32)}px solid #B8432F`, borderRadius: size / 10, fontSize: fs, letterSpacing: '0.02em' }}
      initial={stamp && !reduce ? { scale: 2.4, opacity: 0, rotate: -14 } : { rotate: -4 }}
      animate={{ scale: 1, opacity: 1, rotate: -4 }}
      transition={stamp ? { delay, type: 'spring', stiffness: 520, damping: 22, mass: 0.8 } : { duration: 0 }}
    >
      {text}
    </motion.span>
  );
}
