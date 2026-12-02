/* Figures for the risk section. Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';

void Arrow; void B; void Box; void C; void Curve; void D; void M; void R; void T;

function HedgeLife() {
  return (
    <svg viewBox="0 0 300 122">
      <T x={150} y={12} fill={C}>Exposure opens and closes</T>
      <Box x={10} y={20} w={90} h={28} label="Buy cargo" sub="price fixes" hi />
      <Box x={200} y={20} w={90} h={28} label="Sell cargo" sub="price fixes" hi />
      <line x1={55} y1={62} x2={245} y2={62} stroke={R} strokeWidth="2" />
      <T x={150} y={58} size={8} fill={R}>open flat-price exposure</T>
      <Arrow x1={55} y1={49} x2={55} y2={76} />
      <Arrow x1={245} y1={49} x2={245} y2={76} />
      <Box x={10} y={78} w={90} h={28} label="Sell futures" sub="hedge on" />
      <Box x={200} y={78} w={90} h={28} label="Buy back" sub="hedge off" />
      <T x={150} y={96} size={8}>hedge held in between</T>
      <T x={150} y={118} size={8}>Hedge each priced purchase day; unwind as the sale prices</T>
    </svg>
  );
}

function BasisGap() {
  return (
    <svg viewBox="0 0 300 122">
      <T x={150} y={12} fill={C}>The hedge tracks futures, not your cargo</T>
      <line x1={14} y1={22} x2={14} y2={102} stroke={D} />
      <line x1={14} y1={102} x2={290} y2={102} stroke={D} />
      <Curve pts={[[20, 34], [80, 44], [140, 40], [200, 62], [270, 70]]} color={B} />
      <Curve pts={[[20, 42], [80, 52], [140, 50], [200, 78], [270, 94]]} color={C} dash />
      <line x1={270} y1={71} x2={270} y2={93} stroke={R} strokeWidth="1.6" />
      <T x={262} y={60} size={8} fill={R} anchor="end">basis widens</T>
      <T x={60} y={116} size={8} fill={B}>Futures hedge</T>
      <T x={150} y={116} size={8} fill={C}>Physical cargo</T>
      <T x={240} y={116} size={8} fill={R}>Basis = gap</T>
    </svg>
  );
}

function CreditExposure() {
  return (
    <svg viewBox="0 0 300 130">
      <T x={150} y={12} fill={C}>Exposure = MTM + receivables</T>
      <line x1={20} y1={110} x2={280} y2={110} stroke={D} />
      <rect x={50} y={60} width={60} height={50} fill="none" stroke={C} strokeWidth="1.2" />
      <T x={80} y={84} size={8} fill={C}>Receivables</T>
      <T x={80} y={96} size={8}>unpaid</T>
      <rect x={50} y={30} width={60} height={30} fill="#1C1A12" stroke={B} strokeWidth="1.2" />
      <T x={80} y={40} size={8} fill={C}>MTM</T>
      <T x={80} y={57} size={8}>open deals</T>
      <rect x={170} y={46} width={60} height={64} fill="none" stroke={D} strokeWidth="1.2" />
      <T x={200} y={84} size={8} fill={C}>Open credit</T>
      <rect x={170} y={28} width={60} height={18} fill="#1C1A12" stroke={B} strokeWidth="1.2" />
      <T x={200} y={40} size={8} fill={C}>LC or SBLC</T>
      <line x1={36} y1={46} x2={244} y2={46} stroke={R} strokeWidth="1.2" strokeDasharray="4 3" />
      <T x={248} y={49} size={8} fill={R} anchor="start">limit</T>
      <T x={80} y={123} size={8}>Exposure</T>
      <T x={200} y={123} size={8}>Cover</T>
    </svg>
  );
}

function DoublePledge() {
  return (
    <svg viewBox="0 0 300 112">
      <Box x={10} y={38} w={84} h={34} label="Warehouse" sub="one stock" hi />
      <Box x={196} y={8} w={96} h={22} label="Bank A loan" />
      <Box x={196} y={44} w={96} h={22} label="Bank B loan" />
      <Box x={196} y={80} w={96} h={22} label="Bank C loan" />
      <Arrow x1={96} y1={50} x2={194} y2={20} />
      <Arrow x1={96} y1={55} x2={194} y2={55} />
      <Arrow x1={96} y1={60} x2={194} y2={90} color={R} />
      <T x={145} y={50} size={8}>receipts</T>
      <T x={150} y={110} size={8} fill={R}>Same metal pledged three times: only one real cover</T>
    </svg>
  );
}

function MarginTiming() {
  return (
    <svg viewBox="0 0 300 120">
      <T x={150} y={12} fill={C}>Paper pays daily, physical pays later</T>
      <line x1={20} y1={56} x2={280} y2={56} stroke={D} />
      <T x={30} y={48} size={8}>Day 0</T>
      <T x={62} y={34} size={8} fill={C}>Day 1</T>
      <T x={62} y={46} size={8}>price up</T>
      <T x={260} y={48} size={8}>B/L + 30</T>
      <rect x={64} y={60} width={194} height={10} fill={R} opacity={0.25} />
      <T x={160} y={84} size={8}>cash gap, funded by bank lines</T>
      <Arrow x1={62} y1={58} x2={62} y2={92} color={R} />
      <T x={62} y={104} size={8} fill={R}>margin paid out</T>
      <Arrow x1={260} y1={92} x2={260} y2={60} />
      <T x={260} y={104} size={8} fill={B}>cargo paid</T>
    </svg>
  );
}

function VarDist() {
  const pts: [number, number][] = [];
  for (let x = 20; x <= 280; x += 5) pts.push([x, 100 - 70 * Math.exp(-(((x - 150) / 40) ** 2) / 2)]);
  const tail = pts.filter(([x]) => x <= 84);
  const poly = [...tail, [84, 100 - 70 * Math.exp(-(((84 - 150) / 40) ** 2) / 2)], [84, 100], [20, 100]].map((p) => p.join(',')).join(' ');
  return (
    <svg viewBox="0 0 300 122">
      <T x={150} y={12} fill={C}>VaR is a threshold, not the worst case</T>
      <polygon points={poly} fill={R} opacity={0.3} />
      <Curve pts={pts} color={B} />
      <line x1={20} y1={100} x2={280} y2={100} stroke={D} />
      <line x1={84} y1={100} x2={84} y2={46} stroke={R} strokeDasharray="3 3" />
      <T x={84} y={40} size={8} fill={R}>95% VaR</T>
      <T x={50} y={114} size={8} fill={R}>worst 5% of days</T>
      <T x={150} y={114} size={8}>daily P&amp;L</T>
      <T x={250} y={114} size={8}>gains</T>
    </svg>
  );
}

function Collar() {
  return (
    <svg viewBox="0 0 300 124">
      <T x={150} y={12} fill={C}>A producer's collar: floor and cap</T>
      <line x1={20} y1={104} x2={286} y2={104} stroke={D} />
      <line x1={20} y1={22} x2={20} y2={104} stroke={D} />
      <Curve pts={[[24, 96], [276, 30]]} color={M} dash />
      <Curve pts={[[24, 76], [100, 76], [200, 50], [276, 50]]} color={B} />
      <line x1={100} y1={104} x2={100} y2={76} stroke={D} strokeDasharray="2 3" />
      <line x1={200} y1={104} x2={200} y2={50} stroke={D} strokeDasharray="2 3" />
      <T x={60} y={70} size={8} fill={B}>floor (put)</T>
      <T x={238} y={63} size={8} fill={B}>cap (call sold)</T>
      <T x={250} y={26} size={8} anchor="end">unhedged</T>
      <T x={100} y={116} size={8}>put strike</T>
      <T x={200} y={116} size={8}>call strike</T>
      <T x={276} y={116} size={8} anchor="end">price</T>
    </svg>
  );
}

export const FIGURES_RISK: Record<string, () => React.ReactElement> = {
  'risk-hedge-life': HedgeLife,
  'risk-basis-gap': BasisGap,
  'risk-credit-exposure': CreditExposure,
  'risk-double-pledge': DoublePledge,
  'risk-margin-timing': MarginTiming,
  'risk-var-dist': VarDist,
  'risk-collar': Collar,
};
