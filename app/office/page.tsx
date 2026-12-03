'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { BottomNav } from '@/components/BottomNav';
import { Clocks } from '@/components/Clocks';
import { useDoor } from '@/components/DoorTransition';
import { Lock } from '@/components/Lock';
import { Npcs } from '@/components/Npcs';
import { PromotionGate } from '@/components/Promotion';
import { RoomDecor } from '@/components/RoomDecor';
import { StreakFlame } from '@/components/StreakFlame';
import { nextLesson, roomHasContent, roomOpen } from '@/lib/access';
import { RANKS, earnedRank, nextRankNeeds, roomShare } from '@/lib/ranks';
import { hasQuestion } from '@/lib/content';
import { didShiftToday, dueReview, liveStreak, useHydrated, useProgress } from '@/lib/progress';
import { ROOMS, type Room, type RoomId } from '@/lib/rooms';

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function Office() {
  const p = useProgress();
  const ready = useHydrated();
  const openDoor = useDoor();
  const [toast, setToast] = useState<string | null>(null);

  const rank = earnedRank(p);
  const openIds = useMemo(() => new Set(ROOMS.filter((r) => roomOpen(p, r)).map((r) => r.id)), [p]);
  const streak = liveStreak(p);

  const say = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((t) => (t === msg ? null : t)), 2600);
  };

  const tap = (room: Room) => {
    if (!roomOpen(p, room)) return say(`Opens at Rank ${room.unlockRank}: ${RANKS[room.unlockRank - 1].title}`);
    if (!roomHasContent(room)) return say(`${room.name} is being fitted out. Lessons coming soon.`);
    openDoor(`/room/${room.id}/`, room.name);
  };

  const due = ready ? dueReview(p, hasQuestion).length : 0;
  // What to continue: a half-played lesson first, then the rooms the next promotion needs
  // (your chosen track before the other), then everything else that is open.
  const upNext = useMemo(() => {
    const mine = p.track === 'ta' ? 'traders-desk' : p.track === 'ops' ? 'operations-room' : null;
    const needed = nextRankNeeds(p).flatMap((n) => (n.href ? [n.href.split('/')[2]] : []));
    // At the top rank nothing is "needed": the room that opened last comes first.
    const top = Math.max(...ROOMS.filter((r) => openIds.has(r.id) && roomHasContent(r)).map((r) => r.unlockRank));
    const score = (id: string) => (needed.length ? (needed.includes(id) ? (id === mine ? 0 : 1) : 2) : ROOMS.find((r) => r.id === id)!.unlockRank === top ? 0 : 2);
    const rooms = ROOMS.filter((r) => openIds.has(r.id) && roomHasContent(r));
    const lessons = [...rooms].sort((a, b) => score(a.id) - score(b.id)).map((r) => nextLesson(p, r)).filter((l) => !!l);
    return lessons.find((l) => p.parts[l.id]) ?? lessons[0];
  }, [p, openIds]);

  return (
    <main className="flex min-h-dvh flex-col px-5 pb-24 pt-12">
      <div className="flex items-center justify-between">
        <Link href="/career/" className="flex flex-col gap-0.5">
          <span className="text-[11px] tracking-[0.2em] text-muted">{p.demo ? 'DEMO MODE' : `RANK · ${rank} OF 5`}</span>
          <span className="text-sm font-semibold">{RANKS[rank - 1].title}</span>
        </Link>
        <span className="flex items-center gap-1.5 text-[13px] font-semibold">
          <StreakFlame lit={ready && didShiftToday(p)} />
          {ready ? (streak ? `${streak}-day streak` : 'Start your streak today') : ''}
        </span>
      </div>

      <div className="mt-3">
        <Clocks />
      </div>

      <h1 className="mb-1 mt-5 font-serif text-[38px] font-medium leading-none">The Office</h1>
      <p className="mb-3 text-[13px] text-muted">
        {!ready ? ' ' : didShiftToday(p) ? 'Shift logged for today. Keep going or come back tomorrow.' : 'Step through an open door, or pick up where you left off.'}
      </p>

      {ready && (upNext || due > 0) && (
        <div className="mb-4 flex flex-col gap-2">
          {upNext && (
            <Link href={`/lesson/${upNext.id}/`} className="flex items-center justify-between gap-3 border border-brass bg-panel2 px-4 py-3">
              <span className="flex min-w-0 flex-col">
                <span className="text-[12px] tracking-[0.14em] text-brass">CONTINUE · LESSON {upNext.id}{p.parts?.[upNext.id] ? ` · PART ${p.parts[upNext.id].done + 1}` : ''}</span>
                <span className="truncate font-serif text-[20px] leading-tight text-cream">{upNext.title}</span>
              </span>
              <span aria-hidden className="text-xl text-brass">→</span>
            </Link>
          )}
          {due > 0 && (
            <Link href="/review/" className="w-fit border border-line3 px-3 py-1.5 text-[12px] tracking-[0.1em] text-paper">
              REVIEW · {due} DUE
            </Link>
          )}
        </div>
      )}

      <div className="relative mx-auto w-full max-w-[350px]" style={{ aspectRatio: '350 / 520' }}>
        {ROOMS.map((room) => {
          const open = openIds.has(room.id);
          const { x, y, w, h } = room.box;
          const share = roomShare(p, room.id);
          const isFloor = room.id === 'trading-floor';
          return (
            <motion.button
              key={room.id}
              type="button"
              onClick={() => tap(room)}
              whileTap={{ scale: open ? 0.985 : 1 }}
              aria-label={open ? `Enter ${room.name}` : `${room.name}, locked`}
              className={`absolute box-border text-left ${open ? 'border-[1.5px] border-brass' : 'border border-line2'}`}
              style={{ left: pct(x, 350), top: pct(y, 520), width: pct(w, 350), height: pct(h, 520), background: open ? (isFloor ? '#15140F' : '#121211') : 'transparent' }}
            >
              <RoomDecor id={room.id} open={open} />
              {open ? (
                <>
                  {isFloor && <span className="absolute left-4 top-3 text-[11.5px] tracking-[0.2em] text-brass">OPEN</span>}
                  <span className={`absolute flex items-end justify-between ${isFloor ? 'bottom-3 left-4 right-4' : 'bottom-3 left-3.5 right-3'}`}>
                    <span className="flex flex-col gap-0.5">
                      <span className={`font-serif leading-[1.1] text-cream ${isFloor ? 'text-2xl' : 'text-xl'}`}>{room.name}</span>
                      <span className="text-[11px] text-muted">
                        {roomHasContent(room)
                          ? `${(p.track === 'ta' && room.id === 'traders-desk') || (p.track === 'ops' && room.id === 'operations-room') ? 'Your track' : room.short} · ${Math.round(share.share * 100)}% done`
                          : 'Coming soon'}
                      </span>
                    </span>
                    {isFloor && <span className="text-[11px] tracking-[0.16em] text-brass">ENTER</span>}
                  </span>
                </>
              ) : (
                <span className="absolute bottom-3 left-3 flex flex-col gap-1 text-dim">
                  <span className="text-[11px] tracking-[0.14em]">{roomHasContent(room) ? `RANK ${room.unlockRank}` : 'COMING LATER'}</span>
                  <span className="flex items-center gap-1.5 font-serif text-base leading-[1.1]">
                    {w > 150 && <Lock />}
                    {room.name}
                  </span>
                </span>
              )}
            </motion.button>
          );
        })}

        {/* Doors from the trading floor into the two track rooms: they swing open on promotion */}
        {(['traders-desk', 'operations-room'] as RoomId[]).map((id) => {
          const door = ROOMS.find((r) => r.id === id)!.door!;
          if (!openIds.has(id)) return null;
          return (
            <div key={id} className="pointer-events-none absolute" style={{ left: pct(door.x - 17, 350), top: pct(door.y - 3, 520), width: pct(34, 350) }}>
              <div className="h-[4px] bg-panel" />
              <motion.svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                style={{ transformOrigin: '1px 1px' }}
                transition={{ type: 'spring', stiffness: 70, damping: 12, delay: 0.5 }}
              >
                <path d="M1 1v34" stroke="#C9A961" strokeWidth="1.5" />
                <path d="M1 35A34 34 0 0 0 35 1" stroke="#C9A961" strokeWidth="1" strokeDasharray="3 3" />
              </motion.svg>
            </div>
          );
        })}

        {ready && <Npcs open={openIds} />}
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            style={{ x: '-50%' }}
            className="fixed bottom-20 left-1/2 z-30 w-[calc(100%-40px)] max-w-[390px] rounded-[2px] border border-line3 bg-panel px-4 py-3 text-[13px] text-paper"
            role="status"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <PromotionGate />

      <BottomNav />
    </main>
  );
}
