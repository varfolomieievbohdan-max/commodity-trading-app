/* Figures for the markets section. Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';


/* 15.1 A balance: supply minus demand shows up in stocks, then in spreads. */
function Balance() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={8} y={14} w={78} h={34} label="Supply" sub="output + imports" />
      <Box x={8} y={70} w={78} h={34} label="Demand" sub="runs, use" />
      <Arrow x1={88} y1={31} x2={120} y2={52} />
      <Arrow x1={88} y1={87} x2={120} y2={66} />
      <Box x={122} y={42} w={72} h={34} label="Stocks" sub="build or draw" hi />
      <Arrow x1={196} y1={59} x2={222} y2={59} />
      <T x={260} y={30} fill={C} size={9}>Draw:</T>
      <T x={260} y={42} fill={B} size={8}>backwardation</T>
      <T x={260} y={82} fill={C} size={9}>Build:</T>
      <T x={260} y={94} fill={M} size={8}>contango</T>
      <line x1={226} y1={59} x2={292} y2={59} stroke={D} strokeDasharray="3 3" />
      <T x={150} y={116} size={8}>Spreads react first; flat price follows</T>
    </svg>
  );
}

/* 15.2 The layers of OPEC+ cuts and when each was unwound. */
function OpecLayers() {
  return (
    <svg viewBox="0 0 300 130">
      <T x={150} y={12} fill={C} size={9}>OPEC+ cut layers (mb/d)</T>
      <rect x={20} y={20} width={180} height={26} fill="none" stroke={D} strokeWidth="1.2" />
      <T x={110} y={37} fill={M} size={9}>2.2 voluntary (Nov 2023)</T>
      <T x={250} y={37} fill={M} size={8}>gone Apr-Sep 2025</T>
      <rect x={20} y={52} width={180} height={26} fill="none" stroke={D} strokeWidth="1.2" />
      <T x={110} y={69} fill={M} size={9}>1.65 voluntary (Apr 2023)</T>
      <T x={250} y={69} fill={M} size={8}>gone by Sep 2026</T>
      <rect x={20} y={84} width={180} height={26} fill="#1C1A12" stroke={B} strokeWidth="1.2" />
      <T x={110} y={101} fill={C} size={9}>About 2 group-wide</T>
      <T x={250} y={101} fill={B} size={8}>2027 set in 2027</T>
      <T x={150} y={124} size={8}>Bottom layer: whole group; top two: the voluntary eight</T>
    </svg>
  );
}

/* 15.3 How a Shandong teapot gets its crude. */
function TeapotFlow() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={6} y={14} w={86} h={34} label="MOFCOM" sub="import quota" />
      <Arrow x1={94} y1={31} x2={118} y2={31} />
      <Box x={120} y={14} w={74} h={34} label="Teapot" sub="Shandong" hi />
      <Arrow x1={196} y1={31} x2={220} y2={31} />
      <Box x={222} y={14} w={72} h={34} label="Products" sub="home market" />
      <Box x={120} y={74} w={74} h={34} label="Crude" sub="often discounted" />
      <Arrow x1={157} y1={74} x2={157} y2={50} />
      <T x={58} y={88} fill={R} size={8}>Iran, Russia,</T>
      <T x={58} y={100} fill={R} size={8}>Venezuela barrels</T>
      <T x={258} y={92} size={8}>Quota runs out:</T>
      <T x={258} y={104} size={8}>buying slows</T>
    </svg>
  );
}

/* 15.4 Hormuz and the pipelines that bypass it. */
function Hormuz() {
  return (
    <svg viewBox="0 0 300 130">
      <T x={70} y={16} fill={C} size={9}>The Gulf</T>
      <Curve pts={[[20, 30], [130, 30], [170, 62], [130, 96], [20, 96]]} color={D} />
      <T x={70} y={56} size={8}>Saudi, Iraq, Kuwait,</T>
      <T x={70} y={68} size={8}>UAE, Qatar, Iran</T>
      <circle cx={178} cy={62} r={9} fill="none" stroke={R} strokeWidth="1.4" />
      <T x={178} y={84} fill={R} size={8}>Hormuz</T>
      <Arrow x1={188} y1={62} x2={286} y2={62} color={R} />
      <T x={238} y={54} fill={C} size={8}>~20 mb/d</T>
      <Arrow x1={60} y1={98} x2={60} y2={122} color={B} dash />
      <T x={68} y={118} fill={B} size={8} anchor="start">East-West line to Yanbu (Red Sea)</T>
      <Arrow x1={150} y1={34} x2={222} y2={24} color={B} dash />
      <T x={256} y={20} fill={B} size={8}>Habshan to</T>
      <T x={256} y={32} fill={B} size={8}>Fujairah</T>
    </svg>
  );
}

/* 15.5 From data to a morning view. */
function MorningView() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={6} y={8} w={84} h={24} label="EIA, IEA, OPEC" />
      <Box x={6} y={38} w={84} h={24} label="Kpler, Vortexa" />
      <Box x={6} y={68} w={84} h={24} label="LME, ARA stocks" />
      <Box x={6} y={98} w={84} h={20} label="Reuters, PRAs" />
      <Arrow x1={92} y1={20} x2={124} y2={56} />
      <Arrow x1={92} y1={50} x2={124} y2={60} />
      <Arrow x1={92} y1={80} x2={124} y2={64} />
      <Arrow x1={92} y1={108} x2={124} y2={68} />
      <Box x={126} y={44} w={66} h={34} label="Balance" sub="what changed" hi />
      <Arrow x1={194} y1={61} x2={216} y2={61} />
      <T x={256} y={42} fill={C} size={9}>View:</T>
      <T x={256} y={56} fill={B} size={8}>spread or arb</T>
      <T x={256} y={70} size={8}>book impact</T>
      <T x={256} y={84} size={8}>what to watch</T>
    </svg>
  );
}

/* 16.1 Vitol and Mercuria net profit, 2024 vs 2025 ($bn, rounded). */
function VitolMercuria() {
  const base = 104;
  const k = 9; // px per $bn
  const bars: [string, number, number, string][] = [
    ['Vitol 2024', 60, 8, M],
    ['Vitol 2025', 110, 4.2, B],
    ['Mercuria 2024', 180, 1.5, M],
    ['Mercuria 2025', 230, 1.4, B],
  ];
  return (
    <svg viewBox="0 0 300 130">
      <T x={150} y={12} fill={C} size={9}>Net profit, $bn (rounded)</T>
      <line x1={30} y1={base} x2={290} y2={base} stroke={D} />
      {bars.map(([l, x, v, col]) => (
        <g key={l}>
          <rect x={x - 14} y={base - v * k} width={28} height={v * k} fill="none" stroke={col} strokeWidth="1.4" />
          <T x={x} y={base - v * k - 4} fill={C} size={8}>{String(v)}</T>
          <T x={x} y={base + 12} size={8}>{l.split(' ')[0]}</T>
          <T x={x} y={base + 23} size={8}>{l.split(' ')[1]}</T>
        </g>
      ))}
    </svg>
  );
}

/* 16.2 Two models: a miner that markets vs a trader that owns some assets. */
function TrafGlen() {
  return (
    <svg viewBox="0 0 300 125">
      <T x={75} y={12} fill={C} size={9}>Glencore (listed)</T>
      <Box x={10} y={20} w={130} h={34} label="Industrial" sub="mines, smelters" />
      <Box x={10} y={62} w={130} h={34} label="Marketing" sub="own + third-party flows" hi />
      <Arrow x1={75} y1={54} x2={75} y2={62} />
      <T x={225} y={12} fill={C} size={9}>Trafigura (employee-owned)</T>
      <Box x={160} y={20} w={130} h={34} label="Trading" sub="oil, gas, metals" hi />
      <Box x={160} y={62} w={130} h={34} label="Assets" sub="Nyrstar, terminals" />
      <Arrow x1={225} y1={62} x2={225} y2={54} />
      <T x={150} y={116} size={8}>Glencore's mines feed its traders; Trafigura's assets serve its trading</T>
    </svg>
  );
}

/* 16.3 Gunvor to Centalion timeline. */
function CentalionTimeline() {
  const pts: [number, string, string, string][] = [
    [22, '2000', 'Founded', M],
    [80, '2014', 'Timchenko out', M],
    [140, 'Nov 2025', 'Lukoil bid off', R],
    [200, 'Dec 2025', 'Staff buyout', B],
    [262, 'Oct 2026', 'Centalion', B],
  ];
  return (
    <svg viewBox="0 0 300 100">
      <line x1={14} y1={50} x2={290} y2={50} stroke={D} strokeWidth="1.2" />
      {pts.map(([x, y, l, col], i) => (
        <g key={y}>
          <circle cx={x} cy={50} r={4} fill={col} />
          <T x={x} y={i % 2 ? 76 : 34} fill={C} size={8}>{y}</T>
          <T x={x} y={i % 2 ? 88 : 22} fill={col} size={8}>{l}</T>
        </g>
      ))}
    </svg>
  );
}

/* 16.4 Where the mid-size US houses sit. */
function HoustonMap() {
  return (
    <svg viewBox="0 0 300 125">
      <T x={80} y={12} fill={C} size={9}>Head offices</T>
      <Box x={10} y={20} w={140} h={28} label="Stamford, CT" sub="CCI, Freepoint" />
      <Box x={10} y={56} w={140} h={28} label="New York" sub="Hartree" />
      <T x={230} y={12} fill={C} size={9}>Physical desks</T>
      <Box x={170} y={34} w={120} h={40} label="Houston" sub="crude, gas, power, LNG" hi />
      <Arrow x1={152} y1={34} x2={168} y2={48} />
      <Arrow x1={152} y1={70} x2={168} y2={60} />
      <T x={150} y={104} size={8}>Ops, scheduling and much US trading sit in Houston,</T>
      <T x={150} y={116} size={8}>close to pipelines, refineries and export docks</T>
    </svg>
  );
}

export const FIGURES_MARKETS: Record<string, () => React.ReactElement> = {
  'markets-balance': Balance,
  'markets-opec-layers': OpecLayers,
  'markets-teapot-flow': TeapotFlow,
  'markets-hormuz': Hormuz,
  'markets-morning-view': MorningView,
  'markets-vitol-mercuria': VitolMercuria,
  'markets-traf-glen': TrafGlen,
  'markets-centalion-timeline': CentalionTimeline,
  'markets-houston-map': HoustonMap,
};
