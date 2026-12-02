'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { Bar } from '@/components/Bar';
import { Hanko } from '@/components/Hanko';
import { InterviewScene, type Mood } from '@/components/InterviewScene';
import { Lock } from '@/components/Lock';
import { PromotionGate } from '@/components/Promotion';
import { getLesson, lessonOfQuestion, type Question } from '@/lib/content';
import { INTERVIEW_LENGTH, PASS, canSitToday, coveredLessons, interviewOpen, pickInterview, reaction, verdict } from '@/lib/interview';
import { nextLesson } from '@/lib/access';
import { todayKey } from '@/lib/dates';
import { XP, finishInterview, markMissed, useHydrated, useProgress } from '@/lib/progress';
import { getRoom, roomLessons, type RoomId } from '@/lib/rooms';
import { TOP_RANK } from '@/lib/ranks';

type Phase = 'intro' | 'ask' | 'result';

function choices(q: Question): { key: string; text: string }[] {
  if (q.type === 'tf') return [{ key: 'True', text: 'True' }, { key: 'False', text: 'False' }];
  const raw = q.type === 'fill' ? (q.bank ?? []).map((w) => ({ key: w, text: w })) : (q.options ?? []);
  const a = [...raw];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Interview XP: the review rate per right answer plus a bonus for an offer. Paid only on a new best. */
const interviewXp = (score: number) => Math.round(score * INTERVIEW_LENGTH) * XP.review + (score >= PASS ? 30 : 0);

/** "the Trading Floor", "the Chartering room". */
const roomPhrase = (name: string) => (/(Room|Floor|Desk|Suite|Vault|Library|Boardroom)$/.test(name) ? `the ${name}` : `the ${name} room`);

const promptText = (q: Question) => (q.type === 'tf' ? `True or false: ${q.prompt}` : q.prompt.replace(/_{3,}/g, '_____'));

export function InterviewView({ id }: { id: RoomId }) {
  const room = getRoom(id)!;
  const p = useProgress();
  const ready = useHydrated();
  const [phase, setPhase] = useState<Phase>('intro');
  const [qs, setQs] = useState<Question[]>([]);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>('talking');
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [line, setLine] = useState('');
  const [paid, setPaid] = useState(0);

  const open = ready && interviewOpen(p, room);
  const q = qs[pos];
  const opts = useMemo(() => (q ? choices(q) : []), [q]);
  const lessonsCovered = ready ? coveredLessons(p, room).length : 0;

  function start() {
    setQs(pickInterview(p, room));
    setPos(0);
    setPicked(null);
    setResults({});
    setPhase('ask');
    setMood('talking');
  }

  function answer(key: string) {
    if (picked !== null || !q) return;
    const ok = key === q.answer;
    setPicked(key);
    setResults((r) => ({ ...r, [q.id]: ok }));
    if (!ok) markMissed(q.id);
    setLine(reaction(ok));
    setMood(ok ? 'nod' : 'shake');
    setTimeout(() => setMood('talking'), 1000);
  }

  function next() {
    if (pos + 1 < qs.length) {
      setPos(pos + 1);
      setPicked(null);
      setMood('talking');
      return;
    }
    const right = Object.values(results).filter(Boolean).length;
    const score = right / qs.length;
    setPaid(finishInterview(room.id, score, interviewXp));
    setLine(verdict(score).title);
    setPhase('result');
    setMood('talking');
  }

  const right = Object.values(results).filter(Boolean).length;
  const score = qs.length ? right / qs.length : 0;
  const v = verdict(score);
  const missed = [...new Set(qs.filter((x) => results[x.id] === false).map((x) => lessonOfQuestion(x.id)))];
  const best = p.interviews?.[room.id]?.best;
  const canSit = ready && canSitToday(p, room, todayKey());
  const toLesson = ready && !open ? nextLesson(p, room) : undefined;

  const bubble =
    phase === 'intro'
      ? open
        ? `Take a seat. You've finished ${roomPhrase(room.name)}. I'll ask you ${INTERVIEW_LENGTH} questions on everything you've covered so far. Answer as if you're already on my desk.`
        : `Come back when you've finished every lesson in ${roomPhrase(room.name)}. Then we'll talk.`
      : phase === 'result'
        ? `${v.title} ${v.line}`
        : picked === null
          ? promptText(q!)
          : `${line} ${q!.why}`;

  // He talks while a new line is on screen, then settles.
  useEffect(() => {
    if (mood !== 'talking') return;
    const words = bubble.split(' ').length;
    const t = setTimeout(() => setMood('idle'), Math.min(3200, 600 + words * 140));
    return () => clearTimeout(t);
  }, [mood, bubble]);

  return (
    <main className="flex min-h-dvh flex-col pb-10">
      <div className="flex items-center justify-between px-6 pb-2 pt-10">
        <Link href={`/room/${room.id}/`} className="py-2 text-xs tracking-[0.16em] text-muted">
          ← {room.name.toUpperCase()}
        </Link>
        {phase === 'ask' && (
          <span className="text-[11.5px] tracking-[0.16em] text-muted">
            {pos + 1} / {qs.length}
          </span>
        )}
      </div>
      {phase === 'ask' && (
        <div className="px-6 pb-2">
          <Bar value={(pos + (picked !== null ? 1 : 0)) / qs.length} />
        </div>
      )}

      <div className="relative border-y border-line bg-[#0F0E0B]">
        <InterviewScene mood={mood} />
      </div>

      <div className="px-6">
        {/* speech bubble, pointing up at him */}
        <div className="relative mt-4" aria-live="polite">
          <div className="absolute -top-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-line3 bg-panel2" />
          <AnimatePresence mode="wait">
            <motion.div
              key={`${phase}-${pos}-${picked ?? ''}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="border border-line3 bg-panel2 p-4"
            >
              <span className={`label ${phase === 'ask' && picked !== null && !results[q!.id] ? 'text-hanko' : 'text-brass'}`}>
                {phase === 'ask' ? (picked === null ? 'The Head of Desk asks' : results[q!.id] ? 'Right' : 'Wrong') : 'The Head of Desk'}
              </span>
              {phase === 'ask' && picked !== null && <p className="mt-2 text-[13px] leading-snug text-muted">{promptText(q!)}</p>}
              <p className={`mt-2 ${phase === 'ask' && picked === null ? `font-serif ${bubble.length > 140 ? 'text-[18px]' : 'text-[21px]'} leading-[1.25] text-cream` : 'text-[15px] leading-relaxed text-paper'}`}>{bubble}</p>
              {phase === 'ask' && picked !== null && !results[q!.id] && (
                <p className="mt-2 text-[13px] text-muted">
                  The answer: <span className="text-cream">{opts.find((o) => o.key === q!.answer)?.text ?? q!.answer}</span>
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {phase === 'intro' && (
          <div className="mt-6 flex flex-col gap-3">
            {open ? (
              <>
                <span className="text-xs text-muted">
                  Questions come from {lessonsCovered} lessons you have covered. Misses go into your review pile; XP is paid when you beat your best.
                  {best !== undefined ? ` Your best so far: ${Math.round(best * 100)}%.` : ''}
                </span>
                {canSit ? (
                  <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={start} className="mt-2 w-full bg-cream py-4 text-sm font-semibold tracking-[0.16em] text-ink">
                    {best !== undefined ? 'SIT IT AGAIN' : 'BEGIN THE INTERVIEW'}
                  </motion.button>
                ) : (
                  <>
                    <span className="text-xs text-paper">Your next sit opens tomorrow. Clear today&apos;s misses in review first.</span>
                    <Link href="/review/" className="mt-2 w-full bg-cream py-4 text-center text-sm font-semibold tracking-[0.16em] text-ink">
                      GO TO REVIEW
                    </Link>
                  </>
                )}
              </>
            ) : (
              ready && (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 text-sm text-dim">
                    <Lock size={16} /> {roomLessons(room).filter((l) => p.completed[l.id]).length} of {roomLessons(room).length} lessons done
                  </div>
                  {toLesson && (
                    <Link href={`/lesson/${toLesson.id}/`} className="w-full bg-cream py-4 text-center text-sm font-semibold tracking-[0.16em] text-ink">
                      NEXT: LESSON {toLesson.id}
                    </Link>
                  )}
                </div>
              )
            )}
          </div>
        )}

        {phase === 'ask' && q && (
          <div className="mt-4 flex flex-col gap-2.5">
            {opts.map((o) => {
              const isRight = picked !== null && o.key === q.answer;
              const isWrong = picked === o.key && o.key !== q.answer;
              return (
                <motion.button
                  key={o.key}
                  type="button"
                  whileTap={picked === null ? { scale: 0.985 } : undefined}
                  onClick={() => answer(o.key)}
                  disabled={picked !== null}
                  className={`border p-3.5 text-left text-[15px] transition-colors ${isRight ? 'border-brass bg-[#1C1A12] text-cream' : isWrong ? 'border-hanko bg-[#2A1512] text-cream' : picked !== null ? 'border-line text-dim' : 'border-line3 text-cream'}`}
                >
                  {o.text}
                  {isRight && <span className="ml-2 text-[11px] tracking-[0.12em] text-brass">✓ CORRECT</span>}
                  {isWrong && <span className="ml-2 text-[11px] tracking-[0.12em] text-hanko">✗ YOUR ANSWER</span>}
                </motion.button>
              );
            })}
            {picked !== null && (
              <div className="sticky bottom-0 -mx-6 mt-3 bg-gradient-to-t from-ink via-ink to-transparent px-6 pb-4 pt-6">
              <motion.button initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} type="button" onClick={next} className="w-full bg-cream py-4 text-sm font-semibold tracking-[0.16em] text-ink">
                {pos + 1 < qs.length ? 'NEXT QUESTION' : 'HEAR THE VERDICT'}
              </motion.button>
              </div>
            )}
          </div>
        )}

        {phase === 'result' && (
          <div className="mt-6 flex flex-col gap-5">
            <div className="flex items-center gap-4 border-y border-line py-4">
              <Hanko size={52} text={v.stamp} stamp delay={0.2} />
              <div className="flex flex-col">
                <span className="font-serif text-[34px] leading-none text-cream">
                  {right} / {qs.length}
                </span>
                <span className="text-xs text-muted">
                  {Math.round(score * 100)}% · offer at {Math.round(PASS * 100)}% · {paid ? `+${paid} XP` : 'no new XP (beat your best to earn more)'}
                </span>
              </div>
            </div>
            <PromotionGate />
            <p className="m-0 text-[13px] leading-relaxed text-paper">
              {p.demo
                ? 'Demo mode: this sit does not count toward promotion.'
                : score >= PASS
                  ? room.unlockRank >= TOP_RANK
                    ? 'An offer from the Head of Desk. Rank 5, Head of Desk, is coming later. '
                    : 'Offers count toward promotion. '
                  : `Score ${Math.round(PASS * 100)}% or more for an offer. ${missed.length ? 'Clear your misses in review, then come back tomorrow for another sit. ' : ''}`}
              {!p.demo && (
                <Link href="/career/" className="text-brass underline decoration-line3 underline-offset-4">
                  See the Career Ladder
                </Link>
              )}
            </p>
            {missed.length > 0 && (
              <div>
                <span className="label text-dim">Brush up on</span>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {missed.map((lid) => (
                    <li key={lid}>
                      <Link href={`/lesson/${lid}/`} className="text-sm text-paper underline decoration-line3 underline-offset-4">
                        {lid} {getLesson(lid)?.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex gap-3">
              {canSit ? (
                <button type="button" onClick={start} className="grow border border-line3 py-3.5 text-xs tracking-[0.16em] text-cream">
                  SIT IT AGAIN
                </button>
              ) : (
                <Link href="/review/" className="grow border border-line3 py-3.5 text-center text-xs tracking-[0.16em] text-cream">
                  CLEAR MISSES
                </Link>
              )}
              <Link href={`/room/${room.id}/`} className="grow bg-cream py-3.5 text-center text-xs font-semibold tracking-[0.16em] text-ink">
                BACK TO THE ROOM
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
