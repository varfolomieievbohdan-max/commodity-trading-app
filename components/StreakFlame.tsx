export function StreakFlame({ lit }: { lit: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={lit ? '#C9A961' : '#5E584C'} strokeWidth="1.8" aria-hidden>
      <path d="M12 3c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 3 1-1-2 0-4 0-5z" fill={lit ? '#C9A96133' : 'none'} />
    </svg>
  );
}
