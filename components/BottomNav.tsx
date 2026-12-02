'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { hasQuestion } from '@/lib/content';
import { dueReview, useProgress } from '@/lib/progress';

const TABS = [
  { href: '/office/', label: 'Office' },
  { href: '/review/', label: 'Review' },
  { href: '/career/', label: 'Career' },
  { href: '/profile/', label: 'Profile' },
];

export function BottomNav() {
  const path = usePathname();
  const due = dueReview(useProgress(), hasQuestion).length;
  return (
    <nav className="safe-bottom fixed bottom-0 left-1/2 z-30 grid w-full max-w-[430px] -translate-x-1/2 grid-cols-4 border-t border-line bg-ink/95 text-center text-[11px] tracking-[0.08em] backdrop-blur">
      {TABS.map((t) => {
        const active = path?.startsWith(t.href.slice(0, -1));
        return (
          <Link key={t.href} href={t.href} className={`relative pb-3 pt-4 uppercase ${active ? 'text-cream' : 'text-dim'}`}>
            {active && <motion.span layoutId="nav-dot" className="absolute left-1/2 top-0 h-[2px] w-6 -translate-x-1/2 bg-brass" />}
            {t.label}
            {t.label === 'Review' && due > 0 && (
              <span className="ml-1 rounded-full bg-hanko px-1.5 py-px text-[9px] tracking-normal text-cream">{due}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
