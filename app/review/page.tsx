'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { BottomNav } from '@/components/BottomNav';
import { Hanko } from '@/components/Hanko';
import { QuestionPlayer, type PlayerResult } from '@/components/QuestionPlayer';
import { getQuestion, hasQuestion, lessonOfQuestion, type Question } from '@/lib/content';
import { XP, addXp, dueReview, finishReview, reviewAnswer, useHydrated, useProgress } from '@/lib/progress';
import { dropBonus, takeBonus } from '@/lib/combo';

const SESSION = 15;

export default function Review() {
  const p = useProgress();
  const ready = useHydrated();
  const [session, setSession] = useState<Question[] | null>(null);
  const [done, setDone] = useState<{ right: number; total: number } | null>(null);

  const due = ready ? dueReview(p, hasQuestion) : [];
  const pile = Object.keys(p.review).filter(hasQuestion).length;

  if (session)
    return (
      <QuestionPlayer
        questions={session}
        kicker="Review"
        closeHref="/review/"
        onClose={() => setSession(null)}
        requeue={false}
        xpPerCorrect={XP.review}
        onAnswer={(q, ok, first) => first && reviewAnswer(q.id, ok)}
        onFinish={(r: PlayerResult) => {
          finishReview();
          addXp(takeBonus().bonus);
          setDone({ right: Object.values(r.firstTry).filter(Boolean).length, total: session.length });
          setSession(null);
        }}
      />
    );

  return (
    <main className="flex min-h-dvh flex-col px-6 pb-28 pt-12">
      <span className="label text-brass">Spaced repetition</span>
      <h1 className="mb-1 mt-2 font-serif text-[38px] font-medium leading-none">Review</h1>
      <p className="mb-8 text-[13px] text-muted">Misses come back today, then at longer gaps until they stick. About one in three right answers returns after a week as a spot check.</p>

      {done && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center gap-4 border border-brass bg-panel2 p-4">
          <Hanko size={44} text="済" stamp delay={0.1} />
          <span className="text-sm text-paper">
            Review done: {done.right} of {done.total} right. Right answers move to a longer interval.
          </span>
        </motion.div>
      )}

      <div className="grid grid-cols-2 border-y border-line">
        <div className="flex flex-col gap-1 py-4">
          <span className="text-[11.5px] tracking-[0.18em] text-muted">DUE TODAY</span>
          <span className="font-serif text-[34px]">{due.length}</span>
        </div>
        <div className="flex flex-col gap-1 border-l border-line py-4 pl-4">
          <span className="text-[11.5px] tracking-[0.18em] text-muted">IN THE PILE</span>
          <span className="font-serif text-[34px]">{pile}</span>
        </div>
      </div>

      {due.length > 0 ? (
        <>
          <ul className="mt-6 flex flex-col gap-2 text-sm text-paper">
            {due.slice(0, 5).map((id) => (
              <li key={id} className="truncate border-l border-line3 pl-3">
                <span className="mr-2 text-xs text-dim">{lessonOfQuestion(id)}</span>
                {getQuestion(id)?.prompt}
              </li>
            ))}
            {due.length > 5 && <li className="pl-3 text-xs text-dim">and {due.length - 5} more</li>}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Weakest first. {due.length > SESSION ? `${due.length} due in all, about ${Math.ceil((due.length * 20) / 60)} min; sessions take ${SESSION} at a time.` : `About ${Math.max(1, Math.ceil((due.length * 20) / 60))} min.`}
          </p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setDone(null);
              dropBonus();
              setSession(due.slice(0, SESSION).map((id) => getQuestion(id)!).filter(Boolean));
            }}
            className="mt-8 h-14 rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink"
          >
            START REVIEW · {Math.min(due.length, SESSION)}
          </motion.button>
        </>
      ) : (
        <p className="mt-8 text-sm leading-relaxed text-muted">
          {pile ? 'Nothing due today. Come back tomorrow.' : 'Nothing to review yet. Missed questions from lessons land here.'}{' '}
          <Link href="/office/" className="text-brass">
            Back to the office
          </Link>
        </p>
      )}
      <BottomNav />
    </main>
  );
}
