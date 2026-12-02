'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Question } from '@/lib/content';
import { Bar } from './Bar';

const TYPE_LABEL: Record<Question['type'], string> = {
  mc: 'Choose one',
  scenario: 'On the desk',
  tf: 'True or false',
  fill: 'Fill the gap',
};

const RIGHT = ['Correct.', 'On the money.', 'Clean.', 'Well booked.', 'Spot on.'];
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
  onAnswer?: (q: Question, correct: boolean, firstTry: boolean) => void;
  onFinish: (r: PlayerResult) => void;
}

const buzz = (ms: number | number[]) => {
  try {
    navigator.vibrate?.(ms);
  } catch {}
};

/** Plays a list of questions. An empty list (e.g. every id was retired) ends at once instead of crashing. */
export function QuestionPlayer(props: Props) {
  const empty = props.questions.length === 0;
  const { onFinish } = props;
  useEffect(() => {
    if (empty) onFinish({ firstTry: {} } as PlayerResult);
  }, [empty, onFinish]);
  return empty ? null : <Player {...props} />;
}

function Player({ questions, kicker, closeHref, onClose, requeue = true, xpPerCorrect = 10, onAnswer, onFinish }: Props) {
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
      buzz(ok ? 12 : [30, 40, 30]);
      onAnswer?.(q, ok, isFirst);
    },
    [picked, q, firstTry, requeue, pos, onAnswer],
  );

  // One advance per question: a double tap on CONTINUE (its panel is still fading out) must not skip ahead.
  const advanced = useRef(-1);
  const next = useCallback(() => {
    if (picked === null || advanced.current === pos) return;
    advanced.current = pos;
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

  const verdict = useMemo(() => {
    const list = correct ? RIGHT : WRONG;
    return list[(pos * 7 + q.id.length) % list.length];
  }, [correct, pos, q.id]);

  const answerText = q.type === 'mc' || q.type === 'scenario' ? q.options?.find((o) => o.key === q.answer)?.text : q.answer;
  const isRetry = queue.indexOf(q.id) < pos;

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
        <Bar value={progress} className="grow" />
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
          <span className="label mt-8 text-brass">
            {kicker} · {TYPE_LABEL[q.type]}
            {isRetry ? ' · Second look' : ''}
          </span>

          {q.type === 'fill' ? (
            <FillPrompt prompt={q.prompt} picked={picked} correct={correct} />
          ) : (
            <h1 className="mb-7 mt-3 font-serif text-[29px] font-medium leading-[1.17]">{q.prompt}</h1>
          )}

          <div className={q.type === 'fill' ? 'flex flex-wrap gap-2.5' : q.type === 'tf' ? 'grid grid-cols-2 gap-2.5' : 'flex flex-col gap-2.5'}>
            {q.type === 'tf' &&
              ['True', 'False'].map((v, i) => <Choice key={v} hint={String(i + 1)} label={v} value={v} q={q} picked={picked} onPick={pick} center />)}
            {(q.type === 'mc' || q.type === 'scenario') &&
              shuffled.opts.map((o, i) => <Choice key={o.key} hint={'ABCDEF'[i]} label={o.text} value={o.key} q={q} picked={picked} onPick={pick} />)}
            {q.type === 'fill' && shuffled.bank.map((w) => <Chip key={w} word={w} q={q} picked={picked} onPick={pick} />)}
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
                {correct && !isRetry && (
                  <motion.span
                    className="text-xs font-semibold tracking-[0.12em] text-brass"
                    initial={{ opacity: 0, y: 8, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    +{xpPerCorrect} XP
                  </motion.span>
                )}
              </div>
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
                className="mt-2 h-[54px] rounded-[2px] bg-cream text-sm font-semibold tracking-[0.08em] text-ink"
              >
                CONTINUE
              </motion.button>
            </motion.div>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="m-0 text-center text-xs text-dim">
              Tap an answer
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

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

function Choice({ hint, label, value, q, picked, onPick, center }: { hint: string; label: string; value: string; q: Question; picked: string | null; onPick: (v: string) => void; center?: boolean }) {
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
      className={`flex min-h-14 items-center gap-3.5 rounded-[2px] border px-4 py-3 text-left text-[15px] leading-snug transition-colors ${center ? 'justify-center' : ''} ${cls}`}
    >
      {!center && <span className="w-[18px] shrink-0 text-xs text-muted no-underline">{hint}</span>}
      <span>{label}</span>
    </motion.button>
  );
}

function Chip({ word, q, picked, onPick }: { word: string; q: Question; picked: string | null; onPick: (v: string) => void }) {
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
      className={`min-h-11 rounded-full border px-4 text-[15px] transition-colors ${
        state === 'right' ? 'border-brass bg-[#1C1A12] text-cream' : state === 'wrong' ? 'border-hanko/80 bg-[#2A1512] text-[#D9B3A8] line-through' : picked ? 'border-line3 text-dim' : 'border-line3 bg-panel text-cream'
      }`}
    >
      {word}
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

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A79F8F" strokeWidth="1.8" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
