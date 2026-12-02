/* Figures for the metals section. Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';

function ChinaShare() {
  const rows: [string, number][] = [
    ['Primary aluminium', 61],
    ['Refined copper', 48],
    ['Lead (mined)', 42],
    ['Zinc (mined)', 32],
    ['Tin (mined)', 24],
  ];
  return (
    <svg viewBox="0 0 300 130">
      <T x={150} y={12} fill={C} size={9}>China's share of world output, 2025</T>
      {rows.map(([name, v], i) => {
        const y = 26 + i * 19;
        const w = v * 1.5;
        return (
          <g key={name}>
            <T x={8} y={y + 9} anchor="start" size={8.5}>{name}</T>
            <rect x={105} y={y} width={150} height={12} fill="none" stroke={D} strokeWidth="0.8" />
            <rect x={105} y={y} width={w} height={12} fill={i === 0 ? B : C} opacity={i === 0 ? 1 : 0.75} />
            <T x={105 + w + 4} y={y + 9} anchor="start" fill={C} size={8.5}>{`${v}%`}</T>
          </g>
        );
      })}
      <T x={150} y={124} size={8}>Nickel is different: Indonesia mines about two-thirds</T>
    </svg>
  );
}

function ValueChain() {
  return (
    <svg viewBox="0 0 300 130">
      <Box x={8} y={8} w={80} h={28} label="Mine" sub="low-grade ore" />
      <Box x={110} y={8} w={80} h={28} label="Concentrate" sub="20 to 30% Cu" hi />
      <Box x={212} y={8} w={80} h={28} label="Smelter" sub="and refinery" />
      <Arrow x1={88} y1={22} x2={108} y2={22} />
      <Arrow x1={190} y1={22} x2={210} y2={22} />
      <T x={150} y={50} fill={B} size={8}>Concentrate desk: mines to smelters</T>
      <Arrow x1={252} y1={36} x2={252} y2={64} color={D} />
      <Box x={212} y={66} w={80} h={28} label="Cathode" sub="or ingot, 99.99%" hi />
      <Box x={110} y={66} w={80} h={28} label="Semis" sub="rod, sheet, tube" />
      <Box x={8} y={66} w={80} h={28} label="Fabricator" sub="cables, cans, cars" />
      <Arrow x1={212} y1={80} x2={192} y2={80} />
      <Arrow x1={110} y1={80} x2={90} y2={80} />
      <T x={150} y={110} fill={B} size={8}>Refined desk: smelters to fabricators</T>
      <T x={150} y={124} size={8}>Traders sit at the two hand-offs, shown in brass</T>
    </svg>
  );
}

function ConcValue() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={6} y={10} w={88} h={30} label="9,100 dmt" sub="at 26.0% Cu" />
      <Box x={106} y={10} w={88} h={30} label="Pay 25.0%" sub="1 unit deducted" />
      <Box x={206} y={10} w={88} h={30} label="2,275 t Cu" sub="x LME QP average" hi />
      <Arrow x1={94} y1={25} x2={104} y2={25} />
      <Arrow x1={194} y1={25} x2={204} y2={25} />
      <Arrow x1={250} y1={40} x2={250} y2={58} color={D} />
      <Box x={206} y={60} w={88} h={30} label="Gross value" sub="$22.75m" />
      <Box x={106} y={60} w={88} h={30} label="Minus" sub="TC, RC, penalties" />
      <Box x={6} y={60} w={88} h={30} label="Net value" sub="$22.44m" hi />
      <Arrow x1={206} y1={75} x2={196} y2={75} />
      <Arrow x1={106} y1={75} x2={96} y2={75} color={R} />
      <T x={150} y={110} size={8}>Illustrative: LME $10,000/t, TC $20/dmt, RC 2.0 c/lb</T>
    </svg>
  );
}

function PromptDates() {
  const daily = Array.from({ length: 21 }, (_, i) => 12 + i * 5);
  const weekly = Array.from({ length: 6 }, (_, i) => 122 + i * 10);
  const monthly = Array.from({ length: 7 }, (_, i) => 185 + i * 17);
  return (
    <svg viewBox="0 0 300 110">
      <T x={150} y={12} fill={C} size={9}>LME prompt dates for copper and aluminium</T>
      <line x1={10} y1={60} x2={290} y2={60} stroke={D} strokeWidth="1.2" />
      {daily.map((x) => <line key={`d${x}`} x1={x} y1={55} x2={x} y2={65} stroke={B} strokeWidth="1" />)}
      {weekly.map((x) => <line key={`w${x}`} x1={x} y1={53} x2={x} y2={67} stroke={C} strokeWidth="1" />)}
      {monthly.map((x) => <line key={`m${x}`} x1={x} y1={51} x2={x} y2={69} stroke={M} strokeWidth="1" />)}
      <T x={62} y={42} fill={B} size={8.5}>Every business day</T>
      <T x={147} y={42} fill={C} size={8.5}>Wednesdays</T>
      <T x={240} y={42} size={8.5}>Third Wednesdays</T>
      <T x={12} y={82} anchor="start" size={8}>Cash, T+2</T>
      <T x={115} y={82} fill={B} size={8}>3M</T>
      <T x={175} y={82} size={8}>6M</T>
      <T x={290} y={82} anchor="end" size={8}>123M</T>
      <T x={150} y={102} size={8}>Any business day out to 3M is a prompt</T>
    </svg>
  );
}

function WarrantQueue() {
  return (
    <svg viewBox="0 0 300 110">
      <Box x={4} y={30} w={64} h={30} label="Live" sub="on warrant" />
      <Box x={80} y={30} w={64} h={30} label="Cancelled" sub="to take out" hi />
      <Box x={156} y={30} w={64} h={30} label="Queue" sub="waits to load" />
      <Box x={232} y={30} w={64} h={30} label="Loaded out" sub="to the buyer" />
      <Arrow x1={68} y1={45} x2={78} y2={45} />
      <Arrow x1={144} y1={45} x2={154} y2={45} />
      <Arrow x1={220} y1={45} x2={230} y2={45} />
      <rect x={156} y={30} width={64} height={30} fill="none" stroke={R} strokeWidth="1.4" />
      <T x={188} y={20} fill={R} size={8}>Rent still paid</T>
      <T x={112} y={20} fill={B} size={8}>Stocks look smaller</T>
      <T x={150} y={82} size={8}>Detroit, 2014: queues of more than 600 days</T>
      <T x={150} y={98} size={8}>Long queue, scarce free metal, higher regional premium</T>
    </svg>
  );
}

function Nickel2022() {
  const y = (k: number) => 120 - k;
  return (
    <svg viewBox="0 0 300 135">
      <T x={150} y={11} fill={C} size={9}>LME 3-month nickel, $ thousand per tonne</T>
      <line x1={30} y1={y(0)} x2={290} y2={y(0)} stroke={D} strokeWidth="1" />
      <line x1={30} y1={y(0)} x2={30} y2={y(105)} stroke={D} strokeWidth="1" />
      <T x={26} y={y(100) + 3} anchor="end" size={8}>100</T>
      <T x={26} y={y(50) + 3} anchor="end" size={8}>50</T>
      <line x1={30} y1={y(100)} x2={290} y2={y(100)} stroke={D} strokeWidth="0.5" strokeDasharray="2 3" />
      <line x1={30} y1={y(50)} x2={290} y2={y(50)} stroke={D} strokeWidth="0.5" strokeDasharray="2 3" />
      <Curve pts={[[40, y(24)], [80, y(25)], [120, y(29)], [160, y(48)]]} color={C} />
      <Curve pts={[[160, y(48)], [185, y(101)]]} color={R} />
      <Curve pts={[[185, y(101)], [200, y(80)]]} color={R} dash />
      <line x1={200} y1={y(0)} x2={200} y2={y(105)} stroke={B} strokeWidth="1" strokeDasharray="3 3" />
      <T x={210} y={y(72)} anchor="start" fill={B} size={8}>8 Mar: trading</T>
      <T x={210} y={y(62)} anchor="start" fill={B} size={8}>halted, trades</T>
      <T x={210} y={y(52)} anchor="start" fill={B} size={8}>cancelled</T>
      <T x={170} y={y(98)} anchor="end" fill={R} size={8}>above $100k</T>
      <T x={156} y={y(56)} anchor="end" size={8}>7 Mar ~$48k</T>
      <T x={40} y={y(-11)} anchor="start" size={8}>late Feb</T>
      <T x={160} y={y(-11)} size={8}>7 Mar</T>
      <T x={290} y={y(-11)} anchor="end" size={8}>reopened 16 Mar</T>
    </svg>
  );
}

function AvgHedge() {
  const days = Array.from({ length: 20 }, (_, i) => i);
  return (
    <svg viewBox="0 0 300 125">
      <T x={150} y={12} fill={C} size={9}>Short hedge left open through the QP month</T>
      <line x1={36} y1={95} x2={292} y2={95} stroke={D} strokeWidth="1" />
      {days.map((i) => {
        const h = ((20 - i) / 20) * 64;
        return <rect key={i} x={50 + i * 12} y={95 - h} width={8} height={h} fill={i === 0 ? B : C} opacity={i === 0 ? 1 : 0.7} />;
      })}
      <T x={34} y={34} anchor="end" size={8}>100%</T>
      <T x={34} y={95} anchor="end" size={8}>0</T>
      <T x={54} y={26} anchor="start" fill={B} size={8}>Sold before the QP</T>
      <T x={290} y={50} anchor="end" size={8}>Buy back 1/20 each day</T>
      <T x={170} y={108} size={8}>Pricing days 1 to 20</T>
      <T x={150} y={121} size={8}>Hedge averages like the physical price</T>
    </svg>
  );
}

void Arrow; void B; void Box; void C; void Curve; void D; void M; void R; void T;

export const FIGURES_METALS: Record<string, () => React.ReactElement> = {
  'metals-china-share': ChinaShare,
  'metals-value-chain': ValueChain,
  'metals-conc-value': ConcValue,
  'metals-prompt-dates': PromptDates,
  'metals-warrant-queue': WarrantQueue,
  'metals-nickel-2022': Nickel2022,
  'metals-avg-hedge': AvgHedge,
};
