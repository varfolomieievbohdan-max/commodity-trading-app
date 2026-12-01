'use client';

import Link from 'next/link';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { useMemo, useState } from 'react';
import { CountUp } from '@/components/CountUp';
import { Hanko } from '@/components/Hanko';
import { QuestionPlayer, type PlayerResult } from '@/components/QuestionPlayer';
import { RealWorldCard } from '@/components/RealWorldCard';
import { RichText } from '@/components/RichText';
import { extraFor } from '@/lib/extras';
import { lessonOpen } from '@/lib/access';
import { getLesson } from '@/lib/content';
import { RANKS, earnedRank, nextRankNeeds } from '@/lib/ranks';
import { XP, finishLesson, liveStreak, useHydrated, useProgress } from '@/lib/progress';
import { roomLessons, roomOfLesson } from '@/lib/rooms';

type Phase = 'brief' | 'quiz' | 'done';

export function LessonView({ id }: { id: string }) {
  const lesson = getLesson(id)!;
  const room = roomOfLesson(lesson);
  const p = useProgress();
  const ready = useHydrated();
  const [phase, setPhase] = useState<Phase>('brief');
  const [summary, setSummary] = useState<{ right: number; total: number; xp: number } | null>(null);
  const roomHref = `/room/${room.id}/`;

  if (ready && !lessonOpen(p, lesson) && phase === 'brief') {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-8 text-center">
        <p className="font-serif text-2xl">This lesson is still locked.</p>
        <Link href={roomHref} className="text-sm tracking-[0.12em] text-brass">
          BACK TO {room.name.toUpperCase()}
        </Link>
      </main>
    );
  }

  const finish = (r: PlayerResult) => {
    const ids = Object.keys(r.firstTry);
    const right = ids.filter((k) => r.firstTry[k]).length;
    // A replay still earns something, but far less than the first run, so XP can't be farmed.
    const xp = p.completed[lesson.id] ? Math.round((right * XP.firstTry) / 4) : right * XP.firstTry + XP.lessonBonus;
    const missed = ids.filter((k) => !r.firstTry[k]);
    finishLesson(lesson.id, right / lesson.questions.length, xp, missed);
    setSummary({ right, total: lesson.questions.length, xp });
    setPhase('done');
  };

  return (
    <AnimatePresence mode="wait">
      {phase === 'brief' && (
        <motion.div key="brief" exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
          <Briefing id={lesson.id} title={lesson.title} kicker={room.name} points={lesson.keyPoints} closeHref={roomHref} onStart={() => setPhase('quiz')} />
        </motion.div>
      )}
      {phase === 'quiz' && (
        <motion.div key="quiz" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <QuestionPlayer questions={lesson.questions} kicker={`Lesson ${lesson.id}`} closeHref={roomHref} onFinish={finish} xpPerCorrect={XP.firstTry} />
        </motion.div>
      )}
      {phase === 'done' && summary && (
        <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <Result lessonId={lesson.id} summary={summary} roomHref={roomHref} streak={liveStreak(p)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Briefing({ id, title, kicker, points, closeHref, onStart }: { id: string; title: string; kicker: string; points: string[]; closeHref: string; onStart: () => void }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const last = i === points.length - 1;
  const go = (d: number) => {
    const n = i + d;
    if (n < 0) return;
    if (n >= points.length) return onStart();
    setDir(d);
    setI(n);
  };
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <main className="flex min-h-dvh flex-col px-5 pb-8 pt-12">
      <div className="flex items-center justify-between">
        <Link href={closeHref} className="py-3 text-xs tracking-[0.16em] text-muted">
          ← {kicker.toUpperCase()}
        </Link>
        <button type="button" onClick={onStart} className="py-3 text-xs tracking-[0.16em] text-dim">
          SKIP TO QUESTIONS
        </button>
      </div>
      <span className="label mt-4 text-brass">Lesson {id} · Briefing</span>
      <h1 className="mb-6 mt-2 font-serif text-[34px] font-medium leading-[1.08]">{title}</h1>

      <div className="relative min-h-[300px] grow">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={i}
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 60, rotate: d * 1.5 }),
              center: { opacity: 1, x: 0, rotate: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -60, rotate: d * -1.5 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={onDragEnd}
            className="flex cursor-grab flex-col gap-3 active:cursor-grabbing"
          >
            <article className={`flex flex-col gap-5 rounded-[2px] border border-line3 bg-panel2 p-6 ${extraFor(id, i) ? '' : 'min-h-[280px]'}`}>
              <span className="font-serif text-[44px] leading-none text-brass">{String(i + 1).padStart(2, '0')}</span>
              <p className="m-0 text-[17px] leading-[1.6] text-paper">
                <RichText text={points[i]} />
              </p>
            </article>
            {extraFor(id, i) && <RealWorldCard extra={extraFor(id, i)!} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2" aria-hidden>
        {points.map((_, k) => (
          <motion.span key={k} className="h-[3px] rounded-full" animate={{ width: k === i ? 22 : 8, background: k <= i ? '#C9A961' : '#2A2824' }} />
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        {i > 0 && (
          <button type="button" onClick={() => go(-1)} className="h-[54px] w-[54px] shrink-0 rounded-[2px] border border-line3 text-muted" aria-label="Previous point">
            ←
          </button>
        )}
        <motion.button
          type="button"
          onClick={() => go(1)}
          whileTap={{ scale: 0.98 }}
          className={`h-[54px] grow rounded-[2px] text-sm font-semibold tracking-[0.08em] ${last ? 'bg-cream text-ink' : 'border border-brass text-brass'}`}
        >
          {last ? 'START QUESTIONS' : 'NEXT POINT'}
        </motion.button>
      </div>
    </main>
  );
}

function Result({ lessonId, summary, roomHref, streak }: { lessonId: string; summary: { right: number; total: number; xp: number }; roomHref: string; streak: number }) {
  const p = useProgress();
  const lesson = getLesson(lessonId)!;
  const next = useMemo(() => {
    const ls = roomLessons(roomOfLesson(lesson));
    const n = ls[ls.findIndex((l) => l.id === lessonId) + 1];
    return n && lessonOpen(p, n) ? n : undefined;
  }, [lesson, lessonId, p]);
  const share = summary.right / summary.total;
  const line = share === 1 ? 'A clean book. Every answer right first time.' : share >= 0.7 ? 'Good shift. Missed ones go to your review pile.' : 'Shift logged. The misses are in your review pile.';

  return (
    <main className="flex min-h-dvh flex-col items-center px-6 pb-10 pt-20 text-center">
      <span className="label text-brass">Lesson {lessonId} · Complete</span>
      <div className="mt-8">
        <Hanko size={96} text="済" stamp delay={0.25} />
      </div>
      <motion.h1 className="mb-2 mt-8 font-serif text-[36px] font-medium leading-tight" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        {lesson.title}
      </motion.h1>
      <motion.p className="m-0 max-w-[300px] text-sm text-paper" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        {line}
      </motion.p>

      <motion.dl className="mt-10 grid w-full grid-cols-3 border-y border-line" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        {[
          ['XP', <>+<CountUp to={summary.xp} delay={1} /></>],
          ['First try', `${summary.right}/${summary.total}`],
          ['Streak', `${streak} day${streak === 1 ? '' : 's'}`],
        ].map(([k, v], i) => (
          <div key={i} className={`flex flex-col gap-1 py-4 ${i ? 'border-l border-line' : ''}`}>
            <dt className="text-[11.5px] tracking-[0.18em] text-muted uppercase">{k}</dt>
            <dd className="m-0 font-serif text-[26px] text-cream">{v}</dd>
          </div>
        ))}
      </motion.dl>

      {(() => {
        const needs = nextRankNeeds(p);
        const rank = earnedRank(p);
        if (!needs.length || p.demo) return null;
        return (
          <motion.div className="mt-5 w-full text-left text-[13px] text-paper" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
            <span className="text-[12px] tracking-[0.14em] text-brass">NEXT RANK: {RANKS[rank].title.toUpperCase()}</span>
            {needs.map((n) => (
              <div key={n.label} className="mt-2 flex items-center gap-3">
                <span className="h-1 grow bg-line">
                  <span className="block h-1 bg-brass" style={{ width: `${(n.done / n.need) * 100}%` }} />
                </span>
                <span className="whitespace-nowrap tabular-nums">
                  {n.done} of {n.need} {n.label}
                </span>
              </div>
            ))}
          </motion.div>
        );
      })()}

      <motion.div className="mt-auto flex w-full flex-col gap-3 pt-10" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
        {next ? (
          <Link href={`/lesson/${next.id}/`} className="flex h-14 items-center justify-center rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink">
            NEXT: LESSON {next.id}
          </Link>
        ) : null}
        {summary.right < summary.total && (
          <Link href="/review/" className="flex h-12 items-center justify-center rounded-[2px] border border-brass text-sm tracking-[0.08em] text-brass">
            FIX {summary.total - summary.right} {summary.total - summary.right === 1 ? 'MISTAKE' : 'MISTAKES'} IN REVIEW
          </Link>
        )}
        <Link href={roomHref} className={`flex h-14 items-center justify-center rounded-[2px] text-sm tracking-[0.08em] ${next ? 'text-muted' : 'bg-cream font-semibold text-ink'}`}>
          BACK TO THE ROOM
        </Link>
        <Link href="/office/" className="py-2 text-xs tracking-[0.14em] text-dim">
          OFFICE
        </Link>
      </motion.div>
    </main>
  );
}
