'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Question } from '@/lib/content';
import { hit, isMilestone, useCombo } from '@/lib/combo';
import { noteRun, setSound, useProgress } from '@/lib/progress';
import { buzz, sfx } from '@/lib/sound';
import { Bar } from './Bar';
import { Batsu, Burst, Maru, Milestone, RunMeter, XpFloat } from './Celebrate';

const TYPE_LABEL: Record<Question['type'], string> = {
  mc: 'Choose one',
  scenario: 'On the desk',
  tf: 'True or false',
  fill: 'Fill the gap',
};

const RIGHT = ['Correct.', 'On the money.', 'Clean.', 'Well booked.', 'Spot on.'];
const HOT = ['In the money.', 'Bid hit.', 'Filled at your price.', 'Sharp.', 'Nailed the spread.', 'Locked in.'];
const WRONG = ['Not quite.', 'Close, but no.', 'Not this time.'];

export interface PlayerResult {
  firstTry: Record<string, boolean>;
}

interface Props {
  questions: Question[];
  kicker: string;
  closeHref: string;
  /** When set, the close button calls this instead of navigating (e.g. to end a review session in place). */
  onClose?: () => void;
  /** Put wrong answers back at the end of the queue, Duolingo style. */
  requeue?: boolean;
  xpPerCorrect?: number;
  /** Pay XP for streak milestones (held in lib/combo until the caller saves). Off for replays. */
  streakBonus?: boolean;
  onAnswer?: (q: Question, correct: boolean, firstTry: boolean) => void;
  onFinish: (r: PlayerResult) => void;
}

/** Plays a list of questions. An empty list (e.g. every id was retired) ends at once instead of crashing. */
export function QuestionPlayer(props: Props) {
  const empty = props.questions.length === 0;
  const { onFinish } = props;
  useEffect(() => {
    if (empty) onFinish({ firstTry: {} } as PlayerResult);
  }, [empty, onFinish]);
  return empty ? null : <Player {...props} />;
}

type Fx = { run: number; broke: number; bonus: number; seed: number };

function Player({ questions, kicker, closeHref, onClose, requeue = true, xpPerCorrect = 10, streakBonus = true, onAnswer, onFinish }: Props) {
  const { sound } = useProgress();
  const combo = useCombo();
  const [fx, setFx] = useState<Fx | null>(null);
  const [moment, setMoment] = useState<number | null>(null);
  const [queue, setQueue] = useState(() => questions.map((q) => q.id));
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({});
  const byId = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);
  const q = byId.get(queue[pos])!;
  const correct = picked !== null && picked === q.answer;
  const progress = (pos + (picked !== null ? 1 : 0)) / queue.length;
  const base = questions.length;
  const retries = queue.length - base;

  // Options and word banks are shuffled every time a question is shown, so position never gives the answer away.
  const shuffled = useMemo(() => {
    const opts = [...(q.options ?? [])];
    const bank = [...(q.bank ?? [])];
    for (const a of [opts, bank] as unknown[][])
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
    return { opts, bank };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos, q.id]);

  const pick = useCallback(
    (value: string) => {
      if (picked !== null) return;
      setPicked(value);
      const ok = value === q.answer;
      const isFirst = !(q.id in firstTry);
      if (isFirst) setFirstTry((f) => ({ ...f, [q.id]: ok }));
      if (!ok && requeue && isFirst) setQueue((qq) => [...qq, q.id]); // one second look per question
      const r = hit(ok, streakBonus);
      const big = ok && isMilestone(r.run);
      setFx({ ...r, seed: pos * 31 + q.id.length });
      if (ok) noteRun(r.run);
      if (big) setMoment(r.run);
      buzz(big ? [20, 50, 20, 50, 70] : ok ? 12 : [30, 40, 30]);
      if (sound) {
        if (big) sfx.milestone(r.run);
        else if (ok) sfx.right(r.run);
        else sfx.wrong();
      }
      onAnswer?.(q, ok, isFirst);
    },
    [picked, q, firstTry, requeue, pos, onAnswer, streakBonus, sound],
  );

  // One advance per question: a double tap on CONTINUE (its panel is still fading out) must not skip ahead.
  const advanced = useRef(-1);
  const next = useCallback(() => {
    if (picked === null || advanced.current === pos) return;
    advanced.current = pos;
    setMoment(null);
    setFx(null);
    if (pos + 1 >= queue.length) return onFinish({ firstTry });
    setPicked(null);
    setPos(pos + 1);
  }, [picked, pos, queue.length, onFinish, firstTry]);

  // Keyboard: A-D / 1-4 / T-F to answer, Enter or Space to continue.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (picked !== null && (k === 'enter' || k === ' ')) {
        e.preventDefault();
        return next();
      }
      if (picked !== null) return;
      if (q.type === 'tf') {
        if (k === 't' || k === '1') pick('True');
        if (k === 'f' || k === '2') pick('False');
        return;
      }
      const list = q.type === 'fill' ? shuffled.bank : shuffled.opts.map((o) => o.key);
      const i = /^[1-9]$/.test(k) ? Number(k) - 1 : q.type !== 'fill' ? 'abcdef'.indexOf(k) : -1;
      if (i >= 0 && i < list.length) pick(list[i]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [picked, q, pick, next, shuffled]);

  const run = fx?.run ?? combo.run;
  const verdict = useMemo(() => {
    const list = correct ? (run >= 3 ? HOT : RIGHT) : WRONG;
    return list[(pos * 7 + q.id.length) % list.length];
  }, [correct, pos, q.id, run]);

  const answerText = q.type === 'mc' || q.type === 'scenario' ? q.options?.find((o) => o.key === q.answer)?.text : q.answer;
  const isRetry = queue.indexOf(q.id) < pos;
  const gained = correct && !isRetry ? xpPerCorrect : 0;
  const reward = correct && fx ? { xp: gained, bonus: fx.bonus, seed: fx.seed } : undefined;
  const closeMoment = useCallback(() => setMoment(null), []);

  return (
    <main className="flex min-h-dvh flex-col px-5 pb-8 pt-12">
      <div className="flex items-center gap-3.5">
        {onClose ? (
          <button type="button" onClick={onClose} aria-label="Close" className="-ml-3 flex h-11 w-11 items-center justify-center">
            <CloseIcon />
          </button>
        ) : (
          <Link href={closeHref} aria-label="Close" className="-ml-3 flex h-11 w-11 items-center justify-center">
            <CloseIcon />
          </Link>
        )}
        <Bar value={progress} className="grow" hot={combo.run >= 5} />
        <RunMeter run={combo.run} broke={fx?.broke ?? 0} />
        <span className="min-w-14 whitespace-nowrap text-right text-xs tabular-nums text-muted">
          {pos < base ? `${pos + 1} / ${base}` : `Fix ${pos - base + 1} / ${retries}`}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.section
          key={`${pos}-${q.id}`}
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -36 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col"
        >
          <div className="mt-8 flex items-center justify-between gap-3">
            <span className="label text-brass">
              {kicker} · {TYPE_LABEL[q.type]}
              {isRetry ? ' · Second look' : ''}
            </span>
            <button
              type="button"
              onClick={() => setSound(!sound)}
              aria-label={sound ? 'Turn answer sounds off' : 'Turn answer sounds on'}
              aria-pressed={sound}
              className="-my-2 -mr-2 flex h-9 w-9 shrink-0 items-center justify-center"
            >
              <SoundIcon on={sound} />
            </button>
          </div>

          {q.type === 'fill' ? (
            <FillPrompt prompt={q.prompt} picked={picked} correct={correct} />
          ) : (
            <h1 className="mb-7 mt-3 font-serif text-[29px] font-medium leading-[1.17]">{q.prompt}</h1>
          )}

          <div className={q.type === 'fill' ? 'flex flex-wrap gap-2.5' : q.type === 'tf' ? 'grid grid-cols-2 gap-2.5' : 'flex flex-col gap-2.5'}>
            {q.type === 'tf' &&
              ['True', 'False'].map((v, i) => <Choice key={v} hint={String(i + 1)} label={v} value={v} q={q} picked={picked} onPick={pick} reward={reward} center />)}
            {(q.type === 'mc' || q.type === 'scenario') &&
              shuffled.opts.map((o, i) => <Choice key={o.key} hint={'ABCDEF'[i]} label={o.text} value={o.key} q={q} picked={picked} onPick={pick} reward={reward} />)}
            {q.type === 'fill' && shuffled.bank.map((w) => <Chip key={w} word={w} q={q} picked={picked} onPick={pick} reward={reward} />)}
          </div>
        </motion.section>
      </AnimatePresence>

      <div className="mt-auto pt-6">
        <AnimatePresence mode="wait">
          {picked !== null ? (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className={`flex flex-col gap-2.5 border-t pt-4 ${correct ? 'border-brass' : 'border-hanko/70'}`}
              aria-live="polite"
            >
              <div className="flex items-baseline justify-between">
                <span className={`font-serif text-2xl ${correct ? 'text-brassHi' : 'text-[#D98C7A]'}`}>{verdict}</span>
                {correct && (gained > 0 || (fx?.bonus ?? 0) > 0) && (
                  <motion.span
                    className="text-xs font-semibold tracking-[0.12em] text-brass"
                    initial={{ opacity: 0, y: 8, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    +{gained + (fx?.bonus ?? 0)} XP
                  </motion.span>
                )}
              </div>
              <RunLine correct={correct} fx={fx} />
              {!correct && (
                <p className="m-0 text-sm text-cream">
                  Answer: <span className="text-brassHi">{answerText}</span>
                  {requeue && !isRetry ? <span className="text-muted"> · it will come back at the end</span> : null}
                </p>
              )}
              <p className="m-0 text-sm leading-[1.55] text-paper">{q.why}</p>
              <motion.button
                type="button"
                onClick={next}
                whileTap={{ scale: 0.98 }}
                autoFocus
                className="relative mt-2 h-[54px] overflow-hidden rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink"
              >
                {correct && <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-[sheen_0.9s_ease-out_0.35s_1_both] bg-gradient-to-r from-transparent via-white/70 to-transparent motion-reduce:hidden" aria-hidden />}
                <span className="relative">CONTINUE</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="m-0 text-center text-xs text-dim">
              Tap an answer
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>{moment !== null && <Milestone key={moment} run={moment} onDone={closeMoment} />}</AnimatePresence>
    </main>
  );
}

/** Under the verdict: how the run stands after this answer. */
function RunLine({ correct, fx }: { correct: boolean; fx: Fx | null }) {
  if (!fx) return null;
  let text: string | null = null;
  if (correct && fx.run >= 2) {
    const toGo = [5, 10, 20].find((m) => m > fx.run) ?? Math.ceil((fx.run + 1) / 10) * 10;
    text = `${fx.run} in a row${fx.bonus ? ` · streak bonus +${fx.bonus} XP` : ` · ${toGo - fx.run} more for the ${toGo} seal`}`;
  } else if (!correct && fx.broke >= 3) text = `Run of ${fx.broke} ended. Start a new one.`;
  if (!text) return null;
  return (
    <motion.p
      className={`-mt-1 mb-0 text-[12px] tracking-[0.06em] ${correct ? 'text-brass' : 'text-[#D98C7A]'}`}
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.15 }}
    >
      {text}
    </motion.p>
  );
}

type Reward = { xp: number; bonus: number; seed: number };

function useReaction(state: 'idle' | 'right' | 'wrong') {
  const controls = useAnimationControls();
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    if (state === 'right')
      controls.start({
        scale: [1, 1.025, 1],
        boxShadow: ['0 0 0 rgba(201,169,97,0)', '0 0 22px rgba(201,169,97,0.45)', '0 0 8px rgba(201,169,97,0.15)'],
        transition: { duration: 0.55 },
      });
    if (state === 'wrong') controls.start({ x: [0, -7, 7, -5, 5, 0], transition: { duration: 0.4 } });
  }, [state, controls, reduce]);
  return controls;
}

function Choice({ hint, label, value, q, picked, onPick, center, reward }: { hint: string; label: string; value: string; q: Question; picked: string | null; onPick: (v: string) => void; center?: boolean; reward?: Reward }) {
  const isAnswer = value === q.answer;
  const state = picked === null ? 'idle' : isAnswer ? 'right' : picked === value ? 'wrong' : 'idle';
  const controls = useReaction(state);
  const cls =
    state === 'right'
      ? 'border-brass bg-[#1C1A12] text-cream'
      : state === 'wrong'
        ? 'border-hanko/80 bg-[#2A1512] text-[#D9B3A8] line-through decoration-hanko/70'
        : picked !== null
          ? 'border-line3 bg-panel text-dim'
          : 'border-line3 bg-panel text-cream active:border-brass/60';
  return (
    <motion.button
      type="button"
      animate={controls}
      onClick={() => onPick(value)}
      disabled={picked !== null}
      className={`relative flex min-h-14 items-center gap-3.5 rounded-[2px] border px-4 py-3 text-left text-[15px] leading-snug transition-colors ${center ? 'justify-center' : ''} ${state === 'wrong' ? 'pr-11' : ''} ${cls}`}
    >
      {!center && <span className="w-[18px] shrink-0 text-xs text-muted no-underline">{hint}</span>}
      <span>{label}</span>
      <Marks state={state} mine={picked === value} reward={reward} />
    </motion.button>
  );
}

/** Brush marks and rewards on an answered option. */
function Marks({ state, mine, reward }: { state: 'idle' | 'right' | 'wrong'; mine: boolean; reward?: Reward }) {
  if (state === 'wrong') return <Batsu />;
  if (state !== 'right') return null;
  return (
    <>
      <Maru delay={mine ? 0 : 0.3} />
      {mine && reward && (
        <>
          <Burst seed={reward.seed} />
          <XpFloat xp={reward.xp} bonus={reward.bonus} />
        </>
      )}
    </>
  );
}

function Chip({ word, q, picked, onPick, reward }: { word: string; q: Question; picked: string | null; onPick: (v: string) => void; reward?: Reward }) {
  const isAnswer = word === q.answer;
  const used = picked === word;
  const state = picked === null ? 'idle' : isAnswer ? 'right' : used ? 'wrong' : 'idle';
  const controls = useReaction(state);
  return (
    <motion.button
      type="button"
      layout
      animate={controls}
      onClick={() => onPick(word)}
      disabled={picked !== null}
      className={`relative min-h-11 rounded-full border px-4 text-[15px] transition-colors ${
        state === 'right' ? 'border-brass bg-[#1C1A12] text-cream' : state === 'wrong' ? 'border-hanko/80 bg-[#2A1512] text-[#D9B3A8] line-through' : picked ? 'border-line3 text-dim' : 'border-line3 bg-panel text-cream'
      }`}
    >
      {word}
      {state === 'right' && (
        <>
          <Burst seed={reward?.seed ?? 1} className="left-1/2 top-1/2" />
          {used && reward && <XpFloat xp={reward.xp} bonus={reward.bonus} />}
        </>
      )}
    </motion.button>
  );
}

function FillPrompt({ prompt, picked, correct }: { prompt: string; picked: string | null; correct: boolean }) {
  const [before, after = ''] = prompt.split(/_{3,}/);
  return (
    <h1 className="mb-7 mt-3 font-serif text-[29px] font-medium leading-[1.3]">
      {before}
      <span className={`relative inline-block min-w-[88px] border-b-[1.5px] px-1 text-center ${picked ? (correct ? 'border-brass text-brassHi' : 'border-hanko text-[#D98C7A]') : 'border-muted text-transparent'}`}>
        <AnimatePresence mode="wait">
          <motion.span key={picked ?? 'blank'} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="inline-block">
            {picked ?? ' '}
          </motion.span>
        </AnimatePresence>
      </span>
      {after}
    </h1>
  );
}

const SoundIcon = ({ on }: { on: boolean }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={on ? '#A79F8F' : '#5E584C'} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    {on ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A79F8F" strokeWidth="1.8" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
