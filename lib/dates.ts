export const todayKey = (d = new Date()) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const parse = (k: string) => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const addDays = (k: string, n: number) => {
  const d = parse(k);
  d.setDate(d.getDate() + n);
  return todayKey(d);
};

const isWeekend = (k: string) => [0, 6].includes(parse(k).getDay());

/**
 * Market-open streak: only trading days count. Missing a Saturday or Sunday
 * never breaks the streak, the same way markets are shut at the weekend.
 */
export function nextStreak(last: string | null, count: number, today: string) {
  if (last === today) return count;
  if (!last) return 1;
  let k = addDays(last, 1);
  while (k < today) {
    if (!isWeekend(k)) return 1; // a missed market day
    k = addDays(k, 1);
  }
  return count + 1;
}

/** Is the streak still alive today (nothing missed since `last`)? */
export function streakAlive(last: string | null, today: string) {
  if (!last) return false;
  if (last === today) return true;
  let k = addDays(last, 1);
  while (k < today) {
    if (!isWeekend(k)) return false;
    k = addDays(k, 1);
  }
  return true;
}
