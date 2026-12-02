'use client';

import { useState } from 'react';
import { BottomNav } from '@/components/BottomNav';
import { Hanko } from '@/components/Hanko';
import { LESSONS, hasQuestion } from '@/lib/content';
import { RANKS, earnedRank } from '@/lib/ranks';
import { dueReview, liveStreak, resetProgress, setDemo, setTrack, useHydrated, useProgress } from '@/lib/progress';

export default function Profile() {
  const p = useProgress();
  const ready = useHydrated();
  const [confirm, setConfirm] = useState(false);
  const done = Object.keys(p.completed).length;
  const stats: [string, string | number][] = ready
    ? [
        ['XP', p.xp],
        ['Streak', `${liveStreak(p)} ${liveStreak(p) === 1 ? 'day' : 'days'}`],
        ['Lessons', `${done}/${LESSONS.length}`],
        ['Due for review', dueReview(p, hasQuestion).length],
      ]
    : [];

  return (
    <main className="flex min-h-dvh flex-col px-6 pb-28 pt-12">
      <div className="flex items-center gap-4">
        <Hanko size={52} />
        <div className="flex flex-col">
          <span className="label text-muted">Your book</span>
          <span className="font-serif text-[30px] leading-tight">{RANKS[(ready ? earnedRank(p) : 1) - 1].title}</span>
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-2 border-t border-line">
        {stats.map(([k, v], i) => (
          <div key={k} className={`flex flex-col gap-1 border-b border-line py-4 ${i % 2 ? 'border-l pl-4' : ''}`}>
            <dt className="text-[11.5px] tracking-[0.18em] text-muted uppercase">{k}</dt>
            <dd className="m-0 font-serif text-[28px]">{v}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-10 flex flex-col gap-3">
        <span className="label text-brass">Settings</span>
        <div className="flex flex-col gap-2 border border-line3 bg-panel p-4">
          <span className="text-sm">Your goal</span>
          <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Your goal">
            {([['ta', 'Trader Assistant'], ['ops', 'Operator'], [null, 'Not sure']] as const).map(([id, name]) => (
              <button
                key={name}
                type="button"
                role="radio"
                aria-checked={p.track === id}
                onClick={() => setTrack(id)}
                className={`min-h-11 rounded-[2px] border px-2 py-2 text-xs ${p.track === id ? 'border-brass text-cream' : 'border-line3 text-muted'}`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <details className="border border-line3 bg-panel p-4" open={p.demo}>
          <summary className="cursor-pointer text-sm text-muted">Tester tools</summary>
          <label className="mt-3 flex cursor-pointer items-center justify-between gap-4">
            <span className="flex flex-col gap-1">
              <span className="text-sm">Demo mode</span>
              <span className="text-xs text-muted">Opens every room and lesson, for showing the app to someone. It skips the career ladder: promotions pause and interviews sat in demo do not count. Your progress is kept.</span>
            </span>
            <input type="checkbox" className="h-5 w-5 accent-[#C9A961]" checked={p.demo} onChange={(e) => setDemo(e.target.checked)} />
          </label>
        </details>
        <button
          type="button"
          onClick={() => {
            if (!confirm) return setConfirm(true);
            resetProgress();
            setConfirm(false);
          }}
          className={`h-12 rounded-[2px] border text-xs tracking-[0.14em] ${confirm ? 'border-hanko text-hanko' : 'border-line3 text-muted'}`}
        >
          {confirm ? 'TAP AGAIN TO ERASE ALL PROGRESS' : 'RESET PROGRESS'}
        </button>
        <p className="text-xs leading-relaxed text-dim">Progress is saved in this browser only. Clearing site data erases it.</p>
      </section>
      <BottomNav />
    </main>
  );
}
