import type { RoomId } from '@/lib/rooms';

/** Each room looks different: screens on the floor, charts on the desk, a sea chart in Ops. */
export function RoomDecor({ id, open }: { id: RoomId; open: boolean }) {
  const stroke = open ? '#4A4437' : '#26241F';
  if (id === 'trading-floor')
    return (
      <div className="absolute grid grid-cols-5 gap-x-[6.3%] gap-y-[10px]" style={{ left: '5.7%', top: '27%', width: '82%' }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="h-[14px] border" style={{ borderColor: stroke }}>
            <div className="mx-auto mt-[3px] h-[2px] w-1/2" style={{ background: open && i % 3 === 0 ? '#C9A96155' : 'transparent' }} />
          </div>
        ))}
      </div>
    );
  if (id === 'traders-desk')
    return (
      <svg className="absolute" style={{ left: '8%', top: '43%' }} width="140" height="30" viewBox="0 0 140 30" aria-hidden>
        <rect x="0.5" y="0.5" width="62" height="28" fill="none" stroke={stroke} />
        <rect x="74.5" y="0.5" width="62" height="28" fill="none" stroke={stroke} />
        {open && (
          <>
            <polyline points="4,22 14,18 22,20 32,10 42,14 52,6 58,8" fill="none" stroke="#C9A961" strokeWidth="1" opacity="0.7" />
            <polyline points="78,8 90,12 100,10 110,20 120,16 132,22" fill="none" stroke="#B8432F" strokeWidth="1" opacity="0.7" />
          </>
        )}
      </svg>
    );
  if (id === 'operations-room')
    return (
      <svg className="absolute" style={{ left: '8%', top: '42%' }} width="150" height="36" viewBox="0 0 150 36" aria-hidden>
        <rect x="0.5" y="0.5" width="146" height="34" fill="none" stroke={stroke} />
        {open && (
          <>
            <path d="M10 26 C 40 6, 80 30, 136 10" fill="none" stroke="#C9A961" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
            <circle cx="10" cy="26" r="2" fill="#C9A961" />
            <circle cx="136" cy="10" r="2" fill="#F2EBDD" />
          </>
        )}
      </svg>
    );
  return null;
}
