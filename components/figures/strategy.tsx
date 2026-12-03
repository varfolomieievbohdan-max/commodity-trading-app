/* Figures for the strategy section (Junior Trader). Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';

void Arrow; void B; void Box; void C; void Curve; void D; void M; void R; void T;

function CalendarSpread() {
  return (
    <svg viewBox="0 0 300 126">
      <T x={150} y={12} fill={C}>Long Dec, short Feb: you own the gap</T>
      <line x1={30} y1={22} x2={30} y2={105} stroke={D} />
      <line x1={30} y1={105} x2={285} y2={105} stroke={D} />
      <Curve pts={[[50, 35], [100, 45], [150, 53], [200, 60], [250, 66]]} color={B} />
      <Curve pts={[[50, 60], [100, 70], [150, 78], [200, 85], [250, 91]]} color={C} dash />
      <line x1={100} y1={45} x2={200} y2={45} stroke={D} strokeDasharray="3 3" />
      <line x1={200} y1={45} x2={200} y2={60} stroke={R} strokeWidth="1.6" />
      <circle cx={100} cy={45} r={2.5} fill={B} />
      <circle cx={200} cy={60} r={2.5} fill={B} />
      <T x={206} y={53} anchor="start" size={8} fill={R}>spread $2</T>
      <T x={120} y={98} size={8}>parallel fall: same spread</T>
      <T x={50} y={118}>Nov</T>
      <T x={100} y={118} fill={B}>Dec</T>
      <T x={150} y={118}>Jan</T>
      <T x={200} y={118} fill={B}>Feb</T>
      <T x={250} y={118}>Mar</T>
    </svg>
  );
}

function ArbStack() {
  return (
    <svg viewBox="0 0 300 130">
      <rect x={90} y={56} width={60} height={54} fill="none" stroke={C} strokeWidth="1.2" />
      <rect x={90} y={36} width={60} height={20} fill="none" stroke={D} strokeWidth="1.2" />
      <rect x={90} y={26} width={60} height={10} fill="none" stroke={D} strokeWidth="1.2" />
      <T x={84} y={86} anchor="end" size={8} fill={C}>FOB USG $700</T>
      <T x={84} y={49} anchor="end" size={8}>Freight $45</T>
      <T x={84} y={34} anchor="end" size={8}>Costs $10</T>
      <rect x={180} y={10} width={60} height={100} fill="#1C1A12" stroke={B} strokeWidth="1.2" />
      <T x={210} y={64} fill={C}>ARA $770</T>
      <line x1={150} y1={26} x2={240} y2={26} stroke={R} strokeDasharray="3 3" />
      <line x1={246} y1={10} x2={246} y2={26} stroke={R} strokeWidth="1.6" />
      <T x={250} y={21} anchor="start" size={8} fill={R}>+$15/t</T>
      <line x1={70} y1={110} x2={260} y2={110} stroke={D} />
      <T x={120} y={123} size={8}>Delivered cost $755</T>
      <T x={210} y={123} size={8}>Sale price</T>
    </svg>
  );
}

function ThreeTwoOne() {
  return (
    <svg viewBox="0 0 300 122">
      <Box x={8} y={30} w={76} h={34} label="3 crude" sub="3 × $75 = $225" />
      <Arrow x1={86} y1={47} x2={112} y2={47} />
      <Box x={114} y={30} w={72} h={34} label="Refinery" sub="3-2-1" hi />
      <Arrow x1={188} y1={40} x2={214} y2={25} />
      <Arrow x1={188} y1={54} x2={214} y2={69} />
      <Box x={216} y={6} w={78} h={34} label="2 gasoline" sub="2 × $100.80" />
      <Box x={216} y={52} w={78} h={34} label="1 diesel" sub="$109.20" />
      <T x={150} y={104} fill={B}>(201.60 + 109.20 − 225) ÷ 3 = $28.60/bbl</T>
      <T x={150} y={117} size={8}>RBOB and ULSD in $/gal × 42 give $/bbl</T>
    </svg>
  );
}

function BlendGiveaway() {
  return (
    <svg viewBox="0 0 300 130">
      <line x1={30} y1={36} x2={280} y2={36} stroke={R} strokeWidth="1.2" strokeDasharray="4 3" />
      <T x={280} y={30} anchor="end" size={8} fill={R}>spec 0.50% S max</T>
      <rect x={60} y={68} width={60} height={32} fill="none" stroke={C} strokeWidth="1.2" />
      <rect x={60} y={36} width={60} height={32} fill="none" stroke={D} strokeWidth="1" strokeDasharray="3 3" />
      <T x={90} y={55} size={8} fill={R}>giveaway</T>
      <T x={90} y={88} size={9} fill={C}>0.40%</T>
      <rect x={180} y={42} width={60} height={58} fill="#1C1A12" stroke={B} strokeWidth="1.2" />
      <T x={210} y={75} size={9} fill={C}>0.48%</T>
      <T x={250} y={44} anchor="start" size={8}>margin</T>
      <line x1={30} y1={100} x2={280} y2={100} stroke={D} />
      <T x={90} y={112} size={8}>3.3% HSFO in mix</T>
      <T x={210} y={112} size={8} fill={B}>6% HSFO in mix</T>
      <T x={150} y={125} size={8}>Each extra 1% of HSFO saves about $1/t</T>
    </svg>
  );
}

function WarrantQueue() {
  return (
    <svg viewBox="0 0 300 110">
      <T x={150} y={12} fill={C}>Waiting is not free</T>
      <Box x={8} y={30} w={84} h={40} label="LME shed" sub="cancelled metal" hi />
      {[100, 118, 136, 154, 172].map((x) => (
        <rect key={x} x={x} y={44} width={14} height={12} fill="none" stroke={D} strokeWidth="1" />
      ))}
      <T x={143} y={36} size={8} fill={R}>queue: 300 days</T>
      <Arrow x1={190} y1={50} x2={224} y2={50} />
      <Box x={228} y={32} w={64} h={36} label="Buyer" sub="gets metal" />
      <T x={150} y={88} fill={B}>Finance $10,000 × 4% × 300/365 ≈ $330/t</T>
      <T x={150} y={102} size={8}>plus rent to the cap; free metal at +$40/t is cheaper</T>
    </svg>
  );
}

function TolerancePayoff() {
  return (
    <svg viewBox="0 0 300 124">
      <line x1={155} y1={28} x2={155} y2={95} stroke={D} />
      <line x1={30} y1={95} x2={280} y2={95} stroke={D} />
      <Curve pts={[[40, 34], [155, 95], [270, 34]]} color={B} />
      <T x={34} y={22} anchor="start" size={8} fill={C}>price falls: load max</T>
      <T x={280} y={22} anchor="end" size={8} fill={C}>price rises: load min</T>
      <T x={150} y={108} size={8}>price at loading vs the fixed price</T>
      <T x={38} y={108} size={8}>lower</T>
      <T x={270} y={108} size={8}>higher</T>
      <T x={150} y={121} size={8} fill={B}>Gain = 5,000 t × size of the move, either way</T>
    </svg>
  );
}

export const FIGURES_STRATEGY: Record<string, () => React.ReactElement> = {
  'strategy-calendar-spread': CalendarSpread,
  'strategy-arb-stack': ArbStack,
  'strategy-321-crack': ThreeTwoOne,
  'strategy-blend-giveaway': BlendGiveaway,
  'strategy-warrant-queue': WarrantQueue,
  'strategy-tolerance-payoff': TolerancePayoff,
};
