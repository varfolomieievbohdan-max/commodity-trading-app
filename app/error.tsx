'use client';

import { sanitize } from '@/lib/progress';

const KEY = 'traders-book-progress-v1';

/** Last line of defence: if a page crashes, offer to clean the saved book and reload. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  const repair = () => {
    try {
      const raw = localStorage.getItem(KEY);
      localStorage.setItem(KEY, JSON.stringify(sanitize(raw ? JSON.parse(raw) : null)));
    } catch {
      localStorage.removeItem(KEY);
    }
    window.location.reload();
  };
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-4 px-6">
      <span className="label text-hanko">Something broke</span>
      <h1 className="m-0 font-serif text-[32px] leading-tight text-cream">This page hit an error.</h1>
      <p className="m-0 text-sm text-paper">Your progress is saved on this phone. Repairing checks it and keeps everything that is still valid.</p>
      <div className="flex w-full gap-3">
        <button type="button" onClick={repair} className="h-12 grow bg-cream text-sm font-semibold tracking-[0.08em] text-ink">
          REPAIR MY BOOK
        </button>
        <button type="button" onClick={reset} className="h-12 grow border border-line3 text-sm tracking-[0.08em] text-muted">
          TRY AGAIN
        </button>
      </div>
    </main>
  );
}
