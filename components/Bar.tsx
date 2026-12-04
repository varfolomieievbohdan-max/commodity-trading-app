'use client';

import { motion } from 'framer-motion';

export function Bar({ value, className = '', hot = false }: { value: number; className?: string; hot?: boolean }) {
  return (
    <div className={`h-[3px] w-full bg-line ${className}`}>
      <motion.div
        className={`h-[3px] bg-brass ${hot ? 'bar-hot' : ''}`}
        initial={false}
        animate={{ width: `${Math.round(Math.max(0, Math.min(1, value)) * 100)}%` }}
        transition={{ type: 'spring', stiffness: 140, damping: 24 }}
      />
    </div>
  );
}
