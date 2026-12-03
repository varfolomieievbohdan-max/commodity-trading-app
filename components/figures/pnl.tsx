/* Figures for the pnl section (Junior Trader). Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';

void Arrow; void B; void Box; void C; void Curve; void D; void M; void R; void T;

function BookBuild() {
  return (
    <svg viewBox="0 0 300 116">
      <T x={150} y={12} fill={C}>Every part of the book is marked each night</T>
      <Box x={8} y={22} w={66} h={30} label="Physical" sub="deal MTM" />
      <Box x={81} y={22} w={66} h={30} label="Paper" sub="hedge MTM" />
      <Box x={154} y={22} w={66} h={30} label="Stock" sub="at market" />
      <Box x={227} y={22} w={66} h={30} label="Costs" sub="booked" />
      <Arrow x1={41} y1={53} x2={110} y2={79} />
      <Arrow x1={114} y1={53} x2={134} y2={79} />
      <Arrow x1={187} y1={53} x2={166} y2={79} />
      <Arrow x1={260} y1={53} x2={190} y2={79} color={R} />
      <Box x={95} y={80} w={110} h={30} label="Daily P&L" sub="realised + unrealised" hi />
    </svg>
  );
}

function ExplainWaterfall() {
  const base = 100;
  const k = 0.15;
  const bars: { x: number; from: number; to: number; label: string; val: string; color: string }[] = [
    { x: 18, from: 0, to: 300, label: 'Flat', val: '+300', color: B },
    { x: 58, from: 300, to: 280, label: 'Spread', val: '−20', color: R },
    { x: 98, from: 280, to: 480, label: 'New', val: '+200', color: B },
    { x: 138, from: 480, to: 420, label: 'Freight', val: '−60', color: R },
    { x: 178, from: 420, to: 380, label: 'Costs', val: '−40', color: R },
    { x: 218, from: 380, to: 350, label: 'Unexpl.', val: '−30', color: R },
    { x: 258, from: 0, to: 350, label: 'Total', val: '+350', color: C },
  ];
  return (
    <svg viewBox="0 0 300 118">
      <T x={150} y={12} fill={C}>The day's P&amp;L explain, $k</T>
      <line x1={12} y1={base} x2={292} y2={base} stroke={D} />
      {bars.map((b) => {
        const y1 = base - b.from * k;
        const y2 = base - b.to * k;
        const top = Math.min(y1, y2);
        const h = Math.max(Math.abs(y1 - y2), 1.5);
        const up = b.to >= b.from;
        return (
          <g key={b.label}>
            <rect x={b.x} y={top} width={30} height={h} fill={b.color} opacity={b.label === 'Total' ? 0.35 : 0.6} stroke={b.color} />
            <T x={b.x + 15} y={up ? top - 4 : top + h + 10} size={8} fill={b.color === R ? R : C}>{b.val}</T>
            <T x={b.x + 15} y={113} size={8}>{b.label}</T>
          </g>
        );
      })}
    </svg>
  );
}

function PositionLadder() {
  const zero = 62;
  const k = 0.12;
  const months: { m: string; cx: number; phys: number; paper: number }[] = [
    { m: 'Jan', cx: 60, phys: 300, paper: -300 },
    { m: 'Feb', cx: 120, phys: 200, paper: -100 },
    { m: 'Mar', cx: 180, phys: -150, paper: 150 },
    { m: 'Apr', cx: 240, phys: 0, paper: -100 },
  ];
  const bar = (x: number, v: number, color: string) => (
    <rect x={x} y={v >= 0 ? zero - v * k : zero} width={14} height={Math.max(Math.abs(v * k), 0.8)} fill={color} opacity={0.55} stroke={color} />
  );
  return (
    <svg viewBox="0 0 300 136">
      <T x={150} y={12} fill={C}>Net position by pricing month, kb</T>
      <line x1={20} y1={zero} x2={290} y2={zero} stroke={D} />
      {months.map((p) => {
        const net = p.phys + p.paper;
        return (
          <g key={p.m}>
            {bar(p.cx - 16, p.phys, C)}
            {bar(p.cx + 2, p.paper, B)}
            <T x={p.cx} y={109} size={9} fill={C}>{p.m}</T>
            <T x={p.cx} y={121} size={8} fill={net === 0 ? M : R}>{net === 0 ? 'net 0' : `net ${net > 0 ? '+' : '−'}${Math.abs(net)}`}</T>
          </g>
        );
      })}
      <rect x={86} y={127} width={8} height={7} fill={C} opacity={0.55} />
      <T x={98} y={133} size={8} anchor="start">physical</T>
      <rect x={168} y={127} width={8} height={7} fill={B} opacity={0.55} />
      <T x={180} y={133} size={8} anchor="start">paper</T>
    </svg>
  );
}

function Carry() {
  return (
    <svg viewBox="0 0 300 128">
      <T x={150} y={12} fill={C}>Store when the contango beats full carry</T>
      <line x1={20} y1={110} x2={286} y2={110} stroke={D} />
      <line x1={20} y1={22} x2={20} y2={110} stroke={D} />
      <Curve pts={[[30, 90], [90, 72], [150, 58], [210, 48], [270, 42]]} color={B} />
      <Curve pts={[[30, 90], [270, 52]]} color={C} dash />
      <line x1={270} y1={43} x2={270} y2={51} stroke={R} strokeWidth="1.6" />
      <T x={200} y={36} size={8} fill={B}>forward curve</T>
      <T x={180} y={94} size={8} fill={C}>full carry: storage + finance</T>
      <T x={288} y={66} size={8} fill={R} anchor="end">margin</T>
      <T x={30} y={122} size={8} anchor="start">prompt</T>
      <T x={280} y={122} size={8} anchor="end">6 months out</T>
    </svg>
  );
}

function LimitUsage() {
  const x0 = 80;
  const w = 180;
  const rows: { n: string; u: number }[] = [
    { n: 'VaR', u: 65 },
    { n: 'Position', u: 85 },
    { n: 'Tenor', u: 40 },
    { n: 'Stop-loss', u: 105 },
  ];
  return (
    <svg viewBox="0 0 300 122">
      <T x={150} y={12} fill={C}>Limit usage, reported daily</T>
      {rows.map((r, i) => {
        const y = 24 + i * 21;
        const col = r.u > 100 ? R : r.u >= 80 ? B : M;
        return (
          <g key={r.n}>
            <rect x={x0} y={y} width={w} height={12} fill="none" stroke={D} />
            <rect x={x0} y={y} width={(w * r.u) / 100} height={12} fill={col} opacity={0.5} />
            <T x={x0 - 6} y={y + 10} size={9} anchor="end" fill={C}>{r.n}</T>
            <T x={x0 + (w * r.u) / 100 + 4} y={y + 10} size={8} anchor="start" fill={col}>{`${r.u}%`}</T>
          </g>
        );
      })}
      <line x1={x0 + w * 0.8} y1={20} x2={x0 + w * 0.8} y2={106} stroke={B} strokeDasharray="3 3" />
      <line x1={x0 + w} y1={20} x2={x0 + w} y2={106} stroke={R} />
      <T x={x0 + w * 0.8} y={117} size={8} fill={B}>80% warn</T>
      <T x={x0 + w + 6} y={117} size={8} fill={R}>limit</T>
    </svg>
  );
}

function MarginLeaks() {
  const base = 96;
  const k = 70;
  const bars: { x: number; from: number; to: number; label: string; val: string; color: string }[] = [
    { x: 20, from: 0, to: 1.0, label: 'Plan', val: '$1.00', color: B },
    { x: 66, from: 1.0, to: 0.8, label: 'Demurr.', val: '−0.20', color: R },
    { x: 112, from: 0.8, to: 0.59, label: 'Loss', val: '−0.21', color: R },
    { x: 158, from: 0.59, to: 0.47, label: 'Finance', val: '−0.12', color: R },
    { x: 204, from: 0.47, to: 0.42, label: 'Slip', val: '−0.05', color: R },
    { x: 250, from: 0, to: 0.42, label: 'Realised', val: '$0.42', color: C },
  ];
  return (
    <svg viewBox="0 0 300 116">
      <T x={150} y={12} fill={C}>A $1.00 margin after the leaks, $/bbl</T>
      <line x1={12} y1={base} x2={292} y2={base} stroke={D} />
      {bars.map((b) => {
        const y1 = base - b.from * k;
        const y2 = base - b.to * k;
        const top = Math.min(y1, y2);
        const h = Math.abs(y1 - y2);
        const up = b.to >= b.from;
        return (
          <g key={b.label}>
            <rect x={b.x} y={top} width={32} height={h} fill={b.color} opacity={b.label === 'Realised' ? 0.35 : 0.6} stroke={b.color} />
            <T x={b.x + 16} y={up ? top - 4 : top + h + 10} size={8} fill={b.color === R ? R : C}>{b.val}</T>
            <T x={b.x + 16} y={109} size={8}>{b.label}</T>
          </g>
        );
      })}
    </svg>
  );
}

function MonthEnd() {
  return (
    <svg viewBox="0 0 300 112">
      <T x={150} y={12} fill={C}>From desk P&amp;L to official P&amp;L</T>
      <Box x={8} y={26} w={62} h={32} label="Marks" sub="desk P&L" />
      <Box x={84} y={26} w={62} h={32} label="IPV" sub="test marks" />
      <Box x={160} y={26} w={62} h={32} label="Reserves" sub="cut P&L" />
      <Box x={236} y={26} w={56} h={32} label="Sign-off" sub="3 people" hi />
      <Arrow x1={71} y1={42} x2={83} y2={42} />
      <Arrow x1={147} y1={42} x2={159} y2={42} />
      <Arrow x1={223} y1={42} x2={235} y2={42} />
      <T x={150} y={80} size={9} fill={C}>Official = desk P&amp;L − IPV moves − reserves</T>
      <T x={150} y={100} size={8} fill={R}>Error after sign-off: booked next month and explained</T>
    </svg>
  );
}

export const FIGURES_PNL: Record<string, () => React.ReactElement> = {
  'pnl-book-build': BookBuild,
  'pnl-explain-waterfall': ExplainWaterfall,
  'pnl-position-ladder': PositionLadder,
  'pnl-carry': Carry,
  'pnl-limit-usage': LimitUsage,
  'pnl-margin-leaks': MarginLeaks,
  'pnl-month-end': MonthEnd,
};
