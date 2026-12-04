'use client';

import Link from 'next/link';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CountUp } from '@/components/CountUp';
import { Hanko } from '@/components/Hanko';
import { QuestionPlayer, type PlayerResult } from '@/components/QuestionPlayer';
import { PromotionGate } from '@/components/Promotion';
import { RealWorldCard } from '@/components/RealWorldCard';
import { RichText } from '@/components/RichText';
import { extraFor } from '@/lib/extras';
import { lessonOpen } from '@/lib/access';
import { interviewOpen } from '@/lib/interview';
import { checksFor, getLesson, lessonParts, type Part, type Question } from '@/lib/content';
import { RANKS, earnedRank, nextRankNeeds } from '@/lib/ranks';
import { XP, finishPart, liveStreak, markIntroSeen, useHydrated, useProgress } from '@/lib/progress';
import { Onboarding } from '@/components/Onboarding';
import { LeafFall } from '@/components/Celebrate';
import { dropBonus, takeBonus } from '@/lib/combo';
import { sfx } from '@/lib/sound';
import { roomLessons, roomOfLesson } from '@/lib/rooms';

type Summary = { right: number; total: number; xp: number; best: number; bonus: number };

export function LessonView({ id }: { id: string }) {
  const lesson = getLesson(id)!;
  const room = roomOfLesson(lesson);
  const parts = useMemo(() => lessonParts(lesson), [lesson]);
  const p = useProgress();
  const ready = useHydrated();
  const roomHref = `/room/${room.id}/`;
  // Which part to play; fixed once the store is readable so a save does not jump the screen.
  const [partIdx, setPartIdx] = useState<number | null>(null);
  const [phase, setPhase] = useState<'part' | 'saved' | 'done'>('part');
  const [last, setLast] = useState<Summary | null>(null);
  const [whole, setWhole] = useState<Summary | null>(null);
  // Best run and streak bonus across the parts played in this visit.
  const runAcc = useRef({ best: 0, bonus: 0 });

  if (!ready) return <main className="min-h-dvh" />;
  if (partIdx === null) {
    const saved = p.parts[id]?.done ?? 0;
    setPartIdx(Math.min(saved, parts.length - 1));
    return <main className="min-h-dvh" />;
  }

  if (!lessonOpen(p, lesson) && phase === 'part') {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-8 text-center">
        <p className="font-serif text-2xl">This lesson is still locked.</p>
        <Link href={roomHref} className="text-sm tracking-[0.12em] text-brass">
          BACK TO {room.name.toUpperCase()}
        </Link>
      </main>
    );
  }

  const finish = (firstTry: Record<string, boolean>) => {
    const right = Object.values(firstTry).filter(Boolean).length;
    const total = Object.keys(firstTry).length;
    const isLast = partIdx + 1 >= parts.length;
    const replay = !!p.completed[lesson.id];
    // Streak-milestone XP earned during the part (none on replays: the player was told not to pay it).
    const { bonus, best } = takeBonus();
    // A replay still earns something, but far less than the first run, so XP can't be farmed.
    const xp = (replay ? Math.round((right * XP.firstTry) / 4) : right * XP.firstTry + (isLast ? XP.lessonBonus : 0)) + bonus;
    const before = partIdx > 0 ? p.parts[lesson.id] ?? { right: 0, total: 0, xp: 0 } : { right: 0, total: 0, xp: 0 };
    finishPart(lesson.id, partIdx, parts.length, firstTry, xp);
    if (p.sound) sfx.done();
    setLast({ right, total, xp, best, bonus });
    runAcc.current = { best: Math.max(runAcc.current.best, best), bonus: runAcc.current.bonus + bonus };
    if (isLast) {
      setWhole({ right: before.right + right, total: before.total + total, xp: (before.xp ?? 0) + xp, ...runAcc.current });
      setPhase('done');
    } else setPhase('saved');
  };

  // First lesson ever: explain how a shift works, once, over the lesson.
  const showIntro = !p.introSeen && Object.keys(p.completed).length === 0 && Object.keys(p.parts).length === 0;

  return (
    <>
    <AnimatePresence>{showIntro && <Onboarding onClose={markIntroSeen} />}</AnimatePresence>
    <AnimatePresence mode="wait">
      {phase === 'part' && (
        <motion.div key={`part-${partIdx}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
          <PartRun streakBonus={!p.completed[lesson.id]} lessonId={lesson.id} title={lesson.title} kicker={room.name} points={lesson.keyPoints} part={parts[partIdx]} partCount={parts.length} roomHref={roomHref} onFinish={finish} />
        </motion.div>
      )}
      {phase === 'saved' && last && (
        <motion.div key="saved" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <PartSaved
            lessonId={lesson.id}
            title={lesson.title}
            done={partIdx + 1}
            count={parts.length}
            summary={last}
            roomHref={roomHref}
            onNext={() => {
              setPartIdx(partIdx + 1);
              setPhase('part');
            }}
          />
        </motion.div>
      )}
      {phase === 'done' && whole && (
        <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <Result lessonId={lesson.id} summary={whole} roomHref={roomHref} streak={liveStreak(p)} />
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}

type Step = { kind: 'read'; point: number } | { kind: 'check'; point: number; qs: Question[] };

/** One part: read a point, answer 1-2 questions on it, repeat, then a short mixed recap. */
function PartRun({ streakBonus, lessonId, title, kicker, points, part, partCount, roomHref, onFinish }: { streakBonus: boolean; lessonId: string; title: string; kicker: string; points: string[]; part: Part; partCount: number; roomHref: string; onFinish: (firstTry: Record<string, boolean>) => void }) {
  const plan = useMemo(() => {
    const steps: Step[] = [];
    const used = new Set<string>();
    for (const i of part.points) {
      steps.push({ kind: 'read', point: i });
      const checks = checksFor(part.questions.filter((q) => q.point === i));
      checks.forEach((q) => used.add(q.id));
      if (checks.length) steps.push({ kind: 'check', point: i, qs: checks });
    }
    return { steps, rest: part.questions.filter((q) => !used.has(q.id)) };
  }, [part]);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({});
  const [recap, setRecap] = useState<Question[] | null>(null);
  const [leaving, setLeaving] = useState(false);
  const router = useRouter();
  const more = useMoreBelow(step);
  // A part left half way keeps no streak bonus; start this part's count clean.
  useEffect(() => dropBonus(), []);

  const advance = (ft: Record<string, boolean>) => {
    const n = step + 1;
    if (n < plan.steps.length) {
      setDir(1);
      setStep(n);
      return;
    }
    // Recap: the questions not asked yet, then a second look at any missed checks.
    const missed = Object.keys(ft).filter((k) => !ft[k]);
    const qs = [...plan.rest, ...part.questions.filter((q) => missed.includes(q.id))];
    if (!qs.length) return onFinish(ft);
    setRecap(qs);
  };

  const askLeave = () => setLeaving(true);
  const label = partCount > 1 ? `Lesson ${lessonId} · Part ${part.index + 1} of ${partCount}` : `Lesson ${lessonId}`;
  const leaveSheet = leaving && <LeaveSheet partsSaved={part.index} roomHref={roomHref} onStay={() => setLeaving(false)} />;

  if (recap) {
    return (
      <>
        <QuestionPlayer
          key="recap"
          questions={recap}
          kicker={`${label} · Recap`}
          closeHref={roomHref}
          onClose={askLeave}
          requeue
          streakBonus={streakBonus}
          xpPerCorrect={XP.firstTry}
          onFinish={(r: PlayerResult) => onFinish({ ...r.firstTry, ...firstTry })}
        />
        {leaveSheet}
      </>
    );
  }

  const s = plan.steps[step];
  if (s.kind === 'check') {
    return (
      <>
        <QuestionPlayer
          key={`check-${step}`}
          questions={s.qs}
          kicker={`${label} · Quick check`}
          closeHref={roomHref}
          onClose={askLeave}
          requeue={false}
          streakBonus={streakBonus}
          xpPerCorrect={XP.firstTry}
          onFinish={(r: PlayerResult) => {
            const ft = { ...firstTry, ...r.firstTry };
            setFirstTry(ft);
            advance(ft);
          }}
        />
        {leaveSheet}
      </>
    );
  }

  const readSteps = plan.steps.filter((x) => x.kind === 'read');
  const readIdx = readSteps.findIndex((x) => x.point === s.point);
  const hasCheck = plan.steps[step + 1]?.kind === 'check';
  const lastRead = readIdx === readSteps.length - 1;
  const back = () => {
    // Back goes to the previous point's reading, skipping its check.
    for (let k = step - 1; k >= 0; k--)
      if (plan.steps[k].kind === 'read') {
        setDir(-1);
        setStep(k);
        return;
      }
  };
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) advance(firstTry);
    else if (info.offset.x > 60) back();
  };
  const i = s.point;

  return (
    <main className="flex min-h-dvh flex-col px-5 pb-8 pt-12">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => (step === 0 && !Object.keys(firstTry).length ? router.push(roomHref) : askLeave())} className="py-3 text-xs tracking-[0.16em] text-muted">
          ← {kicker.toUpperCase()}
        </button>
        <span className="py-3 text-xs tracking-[0.16em] text-dim">~5 MIN</span>
      </div>
      <span className="label mt-4 text-brass">{label}</span>
      <h1 className="mb-6 mt-2 font-serif text-[34px] font-medium leading-[1.08]">{title}</h1>

      <div className="relative grow">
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
            <article className={`flex flex-col gap-4 rounded-[2px] border border-line3 bg-panel2 p-6 ${extraFor(lessonId, i) ? '' : 'min-h-[260px]'}`}>
              <span className="font-serif text-[30px] leading-none text-brass">{String(i + 1).padStart(2, '0')}</span>
              <p className="m-0 text-[17px] leading-[1.6] text-paper">
                <RichText text={points[i]} />
              </p>
            </article>
            {extraFor(lessonId, i) && <RealWorldCard extra={extraFor(lessonId, i)!} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Buttons stay pinned to the bottom of the screen, so long cards never push them out of reach. */}
      <div className="sticky bottom-0 -mx-5 mt-6 bg-ink/95 px-5 pb-2 pt-3 backdrop-blur">
        <AnimatePresence>
          {more && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={() => window.scrollBy({ top: window.innerHeight * 0.6, behavior: 'smooth' })}
              className="absolute right-5 top-1.5 rounded-full border border-line3 bg-panel2 px-2.5 py-0.5 text-[11px] tracking-[0.12em] text-muted"
            >
              MORE BELOW ↓
            </motion.button>
          )}
        </AnimatePresence>
        <div className="mb-3 flex items-center justify-center gap-2" aria-hidden>
          {readSteps.map((_, k) => (
            <motion.span key={k} className="h-[3px] rounded-full" animate={{ width: k === readIdx ? 22 : 8, background: k <= readIdx ? '#C9A961' : '#2A2824' }} />
          ))}
        </div>
        <div className="flex gap-3">
          {readIdx > 0 && (
            <button type="button" onClick={back} className="h-[54px] w-[54px] shrink-0 rounded-[2px] border border-line3 text-muted" aria-label="Previous point">
              ←
            </button>
          )}
          <motion.button
            type="button"
            onClick={() => advance(firstTry)}
            whileTap={{ scale: 0.98 }}
            className={`h-[54px] grow rounded-[2px] text-sm font-semibold tracking-[0.08em] ${hasCheck || lastRead ? 'bg-cream text-ink' : 'border border-brass text-brass'}`}
          >
            {hasCheck ? 'CHECK YOURSELF' : lastRead ? 'TO THE RECAP' : 'NEXT POINT'}
          </motion.button>
        </div>
      </div>
      {leaveSheet}
    </main>
  );
}

/** True while the page has content below the fold (e.g. a long card under the pinned buttons). */
function useMoreBelow(dep: unknown) {
  const [more, setMore] = useState(false);
  useEffect(() => {
    const check = () => setMore(document.documentElement.scrollHeight - window.innerHeight - window.scrollY > 48);
    const t = setTimeout(check, 450); // after the card animates in
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [dep]);
  return more;
}

function LeaveSheet({ partsSaved, roomHref, onStay }: { partsSaved: number; roomHref: string; onStay: () => void }) {
  const stay = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    stay.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onStay();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onStay]);
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onStay} role="dialog" aria-modal="true" aria-labelledby="leave-title">
      <motion.div
        className="w-full border-t border-line3 bg-panel px-6 pb-8 pt-6"
        initial={{ y: 40 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <p id="leave-title" className="m-0 font-serif text-[24px] text-cream">Leave this part?</p>
        <p className="mb-5 mt-2 text-sm text-paper">
          {partsSaved > 0 ? `Your ${partsSaved === 1 ? 'first part is' : `first ${partsSaved} parts are`} saved. ` : ''}This part starts again next time.
        </p>
        <div className="flex gap-3">
          <button ref={stay} type="button" onClick={onStay} className="h-12 grow rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink">
            KEEP GOING
          </button>
          <Link href={roomHref} className="flex h-12 grow items-center justify-center rounded-[2px] border border-line3 text-sm tracking-[0.08em] text-muted">
            LEAVE
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

function PartSaved({ lessonId, title, done, count, summary, roomHref, onNext }: { lessonId: string; title: string; done: number; count: number; summary: Summary; roomHref: string; onNext: () => void }) {
  const clean = summary.total > 0 && summary.right === summary.total;
  return (
    <main className="flex min-h-dvh flex-col items-center px-6 pb-10 pt-20 text-center">
      <LeafFall count={clean ? 30 : 16} seed={done * 13} />
      <span className="label text-brass">
        Lesson {lessonId} · Part {done} of {count} saved
      </span>
      <div className="mt-8 flex gap-2" aria-hidden>
        {Array.from({ length: count }, (_, k) => (
          <motion.span key={k} className="h-2 w-10 rounded-full" initial={{ background: '#2A2824' }} animate={{ background: k < done ? '#C9A961' : '#2A2824' }} transition={{ delay: 0.2 + k * 0.15 }} />
        ))}
      </div>
      <h1 className="mb-2 mt-8 font-serif text-[32px] font-medium leading-tight">{title}</h1>
      <p className="m-0 max-w-[300px] text-sm text-paper">
        {summary.right} of {summary.total} right first time · +{summary.xp} XP. You can stop here and pick up later.
      </p>
      <RunStats summary={summary} />
      <div className="mt-auto flex w-full flex-col gap-3 pt-10">
        <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={onNext} className="flex h-14 items-center justify-center rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink">
          CONTINUE: PART {done + 1}
        </motion.button>
        <Link href={roomHref} className="flex h-14 items-center justify-center rounded-[2px] text-sm tracking-[0.08em] text-muted">
          BACK TO THE ROOM
        </Link>
      </div>
    </main>
  );
}

/** Best run and streak bonus, shown on the end-of-part and end-of-lesson screens. */
function RunStats({ summary, delay = 0.5 }: { summary: Summary; delay?: number }) {
  const { bestRun } = useProgress();
  if (summary.best < 2) return null;
  const record = summary.best >= bestRun && summary.best >= 5;
  return (
    <motion.div
      className="mt-6 flex items-center gap-3 border border-line3 bg-panel2 px-4 py-3 text-left"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <span className="font-jp text-[22px] leading-none text-brass" aria-hidden>
        連
      </span>
      <span className="text-[13px] leading-snug text-paper">
        Best run: <span className="font-semibold text-cream">{summary.best} in a row</span>
        {record ? <span className="text-brassHi"> · your record</span> : null}
        {summary.bonus > 0 ? (
          <>
            <br />
            Streak bonus <span className="text-brassHi">+{summary.bonus} XP</span> (included)
          </>
        ) : null}
      </span>
    </motion.div>
  );
}

function Result({ lessonId, summary, roomHref, streak }: { lessonId: string; summary: Summary; roomHref: string; streak: number }) {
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
      <LeafFall count={share === 1 ? 44 : 26} seed={lessonId.length * 17} />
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
      <RunStats summary={summary} delay={1.05} />

      <PromotionGate />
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
        {!next && interviewOpen(p, roomOfLesson(lesson)) && (
          <Link href={`/interview/${roomOfLesson(lesson).id}/`} className="flex h-14 items-center justify-center rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink">
            ROOM DONE: SIT THE INTERVIEW
          </Link>
        )}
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
        <Link href={roomHref} className={`flex h-14 items-center justify-center rounded-[2px] text-sm tracking-[0.08em] ${next || interviewOpen(p, roomOfLesson(lesson)) ? 'text-muted' : 'bg-cream font-semibold text-ink'}`}>
          BACK TO THE ROOM
        </Link>
        <Link href="/office/" className="py-2 text-xs tracking-[0.14em] text-dim">
          OFFICE
        </Link>
      </motion.div>
    </main>
  );
}
