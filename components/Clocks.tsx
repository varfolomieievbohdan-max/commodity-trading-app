'use client';

import { useEffect, useState } from 'react';

const fmt = (tz: string, d: Date) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(d);

function genevaOpen(d: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(d);
  const wd = parts.find((p) => p.type === 'weekday')?.value;
  const h = Number(parts.find((p) => p.type === 'hour')?.value);
  return wd !== 'Sat' && wd !== 'Sun' && h >= 8 && h < 19;
}

export function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  if (!now) return <div className="h-4" />;
  const open = genevaOpen(now);
  return (
    <div className="flex items-center gap-3 text-[11.5px] tracking-[0.16em] text-dim">
      <span className="flex items-center gap-1.5">
        <span className={`h-1.5 w-1.5 rounded-full ${open ? 'bg-brass shadow-[0_0_6px_#C9A961]' : 'bg-line3'}`} />
        {open ? 'MARKET OPEN' : 'MARKET CLOSED'}
      </span>
      <span>GVA {fmt('Europe/Zurich', now)}</span>
      <span>HOU {fmt('America/Chicago', now)}</span>
    </div>
  );
}
