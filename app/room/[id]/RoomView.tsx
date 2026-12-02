'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bar } from '@/components/Bar';
import { Hanko } from '@/components/Hanko';
import { Lock } from '@/components/Lock';
import { lessonOpen, roomOpen } from '@/lib/access';
import { CATEGORY_TITLES, lessonParts } from '@/lib/content';
import { RANKS, roomShare } from '@/lib/ranks';
import { useHydrated, useProgress } from '@/lib/progress';
import { getRoom, roomLessons, type RoomId } from '@/lib/rooms';
import { interviewOpen } from '@/lib/interview';

export function RoomView({ id }: { id: RoomId }) {
  const room = getRoom(id)!;
  const p = useProgress();
  const ready = useHydrated();
  const lessons = roomLessons(room);
  const share = roomShare(p, id);
  const open = roomOpen(p, room);

  let lastCat = 0;
  let firstOpenTodo = true;

  return (
    <main className="flex min-h-dvh flex-col px-6 pb-16 pt-12">
      <Link href="/office/" className="w-fit py-3 text-xs tracking-[0.16em] text-muted">
        ← OFFICE
      </Link>
      <span className="label mt-2 text-brass">{room.short}</span>
      <h1 className="mb-1 mt-2 font-serif text-[38px] font-medium leading-none">{room.name}</h1>
      <p className="mb-4 text-[13px] text-muted">{room.blurb}</p>
      <Bar value={ready ? share.share : 0} />
      <span className="mt-2 text-[11px] text-muted">
        {share.done} of {share.total} lessons complete
      </span>

      {ready && open && (
        <Link href={`/interview/${id}/`} className={`mt-6 flex items-center justify-between gap-3 border p-4 ${interviewOpen(p, room) ? 'border-brass bg-panel2' : 'border-line'}`}>
          <span className="flex flex-col gap-1">
            <span className={`text-[11px] tracking-[0.18em] ${interviewOpen(p, room) ? 'text-brass' : 'text-dim'}`}>THE INTERVIEW</span>
            <span className="font-serif text-[20px] leading-tight text-cream">Sit down with the Head of Desk</span>
            <span className="text-xs text-muted">
              {interviewOpen(p, room)
                ? p.interviews?.[id] ? `Best ${Math.round(p.interviews[id].best * 100)}% · 10 questions on everything so far` : '10 questions on everything you have covered'
                : `Opens when all ${lessons.length} lessons here are done`}
            </span>
          </span>
          {interviewOpen(p, room) ? <span className="text-[11px] tracking-[0.16em] text-brass">ENTER</span> : <Lock />}
        </Link>
      )}

      {ready && !open ? (
        <div className="mt-10 flex items-center gap-3 text-dim">
          <Lock size={16} /> Opens at Rank {room.unlockRank}: {RANKS[room.unlockRank - 1].title}
        </div>
      ) : (
        <ol className="mt-8 flex flex-col">
          {lessons.map((l, i) => {
            const done = !!p.completed[l.id];
            const unlocked = ready && lessonOpen(p, l);
            const isNext = unlocked && !done && firstOpenTodo;
            if (isNext) firstOpenTodo = false;
            const showCat = room.categories.length > 1 && l.category !== lastCat;
            lastCat = l.category;
            const last = i === lessons.length - 1;
            return (
              <li key={l.id}>
                {showCat && (
                  <div className="label mb-3 mt-2 pl-[30px] text-dim">
                    {l.category}. {CATEGORY_TITLES[l.category]}
                  </div>
                )}
                <motion.div
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(i, 12) * 0.035 + 0.15 }}
                >
                  <div className="flex w-[14px] flex-col items-center">
                    <div
                      className={`mt-1 h-3 w-3 shrink-0 rounded-full ${done ? 'bg-brass' : isNext ? 'border-[1.5px] border-brass shadow-[0_0_10px_#C9A96188]' : 'border-[1.5px] border-[#4A4437]'}`}
                    />
                    {!last && <div className={`w-px grow ${done ? 'bg-brass/70' : 'bg-[#2E2C27]'}`} />}
                  </div>
                  <LessonRow id={l.id} title={l.title} count={l.questions.length} parts={lessonParts(l).length} partsDone={p.parts?.[l.id]?.done ?? 0} done={done} unlocked={unlocked} isNext={isNext} best={p.completed[l.id]?.best} />
                </motion.div>
              </li>
            );
          })}
        </ol>
      )}
    </main>
  );
}

function LessonRow({ id, title, count, parts, partsDone, done, unlocked, isNext, best }: { id: string; title: string; count: number; parts: number; partsDone: number; done: boolean; unlocked: boolean; isNext: boolean; best?: number }) {
  const body = (
    <div
      className={`mb-4 flex grow items-center justify-between gap-3 rounded-[2px] p-3.5 ${isNext ? 'border border-brass bg-panel2' : 'border border-transparent'} ${unlocked ? '' : 'opacity-50'}`}
    >
      <span className="flex flex-col gap-1">
        <span className={`text-[11px] tracking-[0.18em] ${isNext ? 'text-brass' : 'text-dim'}`}>
          LESSON {id}
          {isNext ? ' · NEXT' : ''}
        </span>
        <span className="font-serif text-[21px] leading-[1.15] text-cream">{title}</span>
        <span className="text-xs text-muted">
          {partsDone > 0 && !done ? `Part ${partsDone + 1} of ${parts} next` : `${parts} ${parts === 1 ? 'part' : 'parts'} · ~${parts * 5} min · ${count} questions`}{done && best !== undefined ? ` · best ${Math.round(best * 100)}%` : ''}
        </span>
      </span>
      {done ? <Hanko size={28} text="済" /> : unlocked ? <span className="text-[11px] tracking-[0.16em] text-brass">{isNext ? 'START' : 'OPEN'}</span> : <Lock />}
    </div>
  );
  return unlocked ? (
    <Link href={`/lesson/${id}/`} className="grow">
      {body}
    </Link>
  ) : (
    <div className="grow">{body}</div>
  );
}
