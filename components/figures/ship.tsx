/* Figures for the ship section. Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';

/* 9.1: typical cargo size by tanker class (bars to scale). */
function ShipTankerSizes() {
  const rows: [string, number, string][] = [
    ['MR', 0.3, '0.3 mb'],
    ['LR2', 0.6, '0.6 mb'],
    ['Aframax', 0.7, '0.7 mb'],
    ['Suezmax', 1.0, '1.0 mb'],
    ['VLCC', 2.0, '2.0 mb'],
  ];
  return (
    <svg viewBox="0 0 300 130">
      {rows.map(([n, v, l], i) => {
        const y = 12 + i * 20;
        const w = v * 90;
        const top = n === 'VLCC';
        return (
          <g key={n}>
            <T x={62} y={y + 10} anchor="end" fill={C} size={9}>{n}</T>
            <rect x={68} y={y} width={w} height={13} fill={top ? '#1C1A12' : 'none'} stroke={top ? B : D} strokeWidth="1.2" />
            <T x={72 + w} y={y + 10} anchor="start" size={8}>{l}</T>
          </g>
        );
      })}
      <line x1={68} y1={110} x2={248} y2={110} stroke={D} strokeWidth="1" />
      <T x={150} y={124} size={8}>Typical cargo, million barrels</T>
    </svg>
  );
}

/* 9.2: who pays what under a voyage charter and a time charter. */
function ShipCharterSplit() {
  const rows: [string, string, string][] = [
    ['Ship and crew', 'Owner', 'Owner'],
    ['Fuel and port costs', 'Owner', 'Charterer'],
    ['Price of the ship', 'Freight', 'Hire per day'],
    ['Pays for delays', 'Charterer', 'Charterer'],
  ];
  return (
    <svg viewBox="0 0 300 130">
      <Box x={112} y={6} w={84} h={20} label="Voyage" hi />
      <Box x={206} y={6} w={84} h={20} label="Time charter" />
      {rows.map(([a, v, t], i) => {
        const y = 46 + i * 22;
        return (
          <g key={a}>
            <T x={8} y={y} anchor="start" fill={C} size={8}>{a}</T>
            <T x={154} y={y} size={8} fill={v === 'Charterer' ? B : M}>{v}</T>
            <T x={248} y={y} size={8} fill={t === 'Charterer' ? B : M}>{t}</T>
            <line x1={8} y1={y + 7} x2={290} y2={y + 7} stroke={D} strokeWidth="0.5" />
          </g>
        );
      })}
      <T x={150} y={128} size={8}>Brass: the charterer (often the trading house) pays</T>
    </svg>
  );
}

/* 9.3: the laytime clock from arrival to departure. */
function ShipLaytimeClock() {
  return (
    <svg viewBox="0 0 300 110">
      <Curve pts={[[20, 60], [60, 60]]} color={D} />
      <Curve pts={[[60, 60], [90, 60]]} color={M} dash />
      <Curve pts={[[90, 60], [200, 60]]} color={B} />
      <Curve pts={[[200, 60], [270, 60]]} color={R} />
      {[20, 60, 90, 200, 270].map((x) => (
        <line key={x} x1={x} y1={54} x2={x} y2={66} stroke={C} strokeWidth="1.2" />
      ))}
      <T x={20} y={46} fill={C} size={8}>Arrives</T>
      <T x={60} y={36} fill={C} size={8}>NOR</T>
      <T x={92} y={46} fill={C} size={8}>Laytime starts</T>
      <T x={200} y={46} fill={C} size={8}>Laytime used up</T>
      <T x={270} y={36} fill={C} size={8}>Hoses off</T>
      <T x={75} y={80} size={8}>6 h notice</T>
      <T x={150} y={80} fill={B} size={8}>Laytime (free time)</T>
      <T x={235} y={80} fill={R} size={8}>Demurrage</T>
      <T x={150} y={102} size={8}>Or laytime starts at all fast, if sooner, as the CP says</T>
    </svg>
  );
}

/* 9.3: demurrage that does not pass through when CP and sale terms differ. */
function ShipB2bDemurrage() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={8} y={20} w={80} h={30} label="Shipowner" sub="charter party" />
      <Box x={110} y={20} w={80} h={30} label="Trader" sub="charterer" hi />
      <Box x={212} y={20} w={80} h={30} label="Buyer" sub="sale contract" />
      <Arrow x1={110} y1={64} x2={88} y2={64} color={R} />
      <T x={99} y={80} fill={R} size={8}>pays $70k</T>
      <Arrow x1={212} y1={64} x2={190} y2={64} color={B} />
      <T x={201} y={80} fill={B} size={8}>pays $40k</T>
      <T x={150} y={100} fill={R} size={9}>Trader keeps a $30k loss</T>
      <T x={150} y={114} size={8}>Cause: shorter laytime or time bar in the sale</T>
    </svg>
  );
}

/* 9.4: where metal sits, bonded or duty paid. */
function ShipMetalStorage() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={6} y={45} w={70} h={30} label="Smelter" sub="or port" />
      <Box x={100} y={45} w={84} h={30} label="Bonded shed" sub="duty unpaid" hi />
      <Box x={206} y={8} w={90} h={30} label="LME warrant" sub="exchange metal" />
      <Box x={206} y={82} w={90} h={30} label="Import cleared" sub="duty and VAT paid" />
      <Arrow x1={76} y1={60} x2={100} y2={60} />
      <Arrow x1={184} y1={52} x2={206} y2={26} />
      <Arrow x1={184} y1={68} x2={206} y2={94} />
      <T x={130} y={102} size={8}>Duty is paid only</T>
      <T x={130} y={113} size={8}>when it enters the country</T>
    </svg>
  );
}

/* 9.5: schematic of the main oil chokepoints, flows in million b/d (EIA, 1H 2025). */
function ShipChokepoints() {
  const rows: [string, number, string][] = [
    ['Malacca', 23.2, 'Asia-bound'],
    ['Hormuz', 20.9, 'Gulf exit'],
    ['Cape of Good Hope', 9.1, 'the long way'],
    ['Suez + SUMED', 4.9, 'to Europe'],
    ['Bab el-Mandeb', 4.2, 'Red Sea'],
    ['Turkish Straits', 3.7, 'Black Sea'],
  ];
  return (
    <svg viewBox="0 0 300 158">
      <T x={150} y={12} fill={C}>Oil through each chokepoint, million b/d</T>
      {rows.map(([n, v, sub], i) => {
        const y = 24 + i * 19;
        const hi = n === 'Hormuz' || n === 'Bab el-Mandeb';
        return (
          <g key={n}>
            <T x={104} y={y + 10} anchor="end" size={8.5} fill={C}>{n}</T>
            <rect x={110} y={y + 2} width={v * 6.6} height={10} fill={hi ? '#2A1512' : '#1C1A12'} stroke={hi ? R : B} strokeWidth="1" />
            <T x={114 + v * 6.6} y={y + 10} anchor="start" size={8} fill={hi ? R : B}>{`${v}`}</T>
            <T x={104} y={y + 18} anchor="end" size={6.5}>{sub}</T>
          </g>
        );
      })}
      <T x={150} y={154} size={7.5}>1H 2025, EIA. Red: closed or at risk in the 2026 war</T>
    </svg>
  );
}

/* 9.6: what each kind of marine insurance covers. */
function ShipInsuranceLayers() {
  const rows: [string, string][] = [
    ['The cargo', 'Cargo insurer (ICC)'],
    ['The ship itself', 'H&M underwriters'],
    ['Liability to others', 'P&I club'],
    ['War and strikes', 'War risk market'],
  ];
  return (
    <svg viewBox="0 0 300 120">
      {rows.map(([a, b], i) => {
        const y = 6 + i * 28;
        const war = i === 3;
        return (
          <g key={a}>
            <Box x={8} y={y} w={118} h={22} label={a} hi={i === 0} />
            <Arrow x1={130} y1={y + 11} x2={162} y2={y + 11} color={war ? R : B} />
            <T x={168} y={y + 15} anchor="start" fill={war ? R : C} size={9}>{b}</T>
          </g>
        );
      })}
    </svg>
  );
}

void M;

export const FIGURES_SHIP: Record<string, () => React.ReactElement> = {
  'ship-tanker-sizes': ShipTankerSizes,
  'ship-charter-split': ShipCharterSplit,
  'ship-laytime-clock': ShipLaytimeClock,
  'ship-b2b-demurrage': ShipB2bDemurrage,
  'ship-metal-storage': ShipMetalStorage,
  'ship-chokepoints': ShipChokepoints,
  'ship-insurance-layers': ShipInsuranceLayers,
};
