/* Figures for the energy section. Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';

function Refinery() {
  return (
    <svg viewBox="0 0 300 132">
      <T x={150} y={12} fill={C}>What a refinery does</T>
      <Box x={6} y={52} w={42} h={24} label="Crude" />
      <Arrow x1={48} y1={64} x2={60} y2={64} />
      <Box x={60} y={30} w={46} h={66} label="CDU" sub="distils" hi />
      <Arrow x1={106} y1={42} x2={120} y2={42} color={D} />
      <Arrow x1={106} y1={63} x2={120} y2={63} color={D} />
      <Arrow x1={106} y1={84} x2={120} y2={84} color={D} />
      <T x={123} y={45} anchor="start" size={8} fill={C}>Light: LPG, naphtha, gasoline</T>
      <T x={123} y={66} anchor="start" size={8} fill={C}>Middle: jet, diesel</T>
      <T x={123} y={87} anchor="start" size={8} fill={C}>Residue (heavy)</T>
      <Arrow x1={150} y1={92} x2={150} y2={104} />
      <Box x={108} y={104} w={92} h={22} label="Cracker / coker" hi />
      <Arrow x1={200} y1={115} x2={220} y2={115} />
      <T x={224} y={113} anchor="start" size={8}>more diesel</T>
      <T x={224} y={123} anchor="start" size={8}>and gasoline</T>
      <T x={8} y={110} anchor="start" size={8}>Simple: CDU only,</T>
      <T x={8} y={121} anchor="start" size={8}>sells residue</T>
    </svg>
  );
}

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

function ProductSeasons() {
  const x = (i: number) => 36 + i * 22;
  const gas = [86, 84, 76, 66, 52, 42, 38, 42, 56, 70, 80, 85];
  const heat = [38, 42, 56, 70, 82, 88, 90, 88, 80, 66, 52, 42];
  return (
    <svg viewBox="0 0 300 120">
      <T x={36} y={16} anchor="start" size={8} fill={B}>Gasoline demand</T>
      <T x={170} y={16} anchor="start" size={8} fill={C}>Heating oil demand</T>
      <line x1={28} y1={100} x2={290} y2={100} stroke={D} />
      <rect x={x(4) + 8} y={22} width={x(8) - x(4) - 8} height={78} fill="none" stroke={D} strokeDasharray="3 3" />
      <T x={(x(4) + 8 + x(8)) / 2} y={30} size={8}>US driving season</T>
      <Curve pts={gas.map((v, i) => [x(i), v] as [number, number])} color={B} />
      <Curve pts={heat.map((v, i) => [x(i), v] as [number, number])} color={C} dash />
      {MONTHS.map((m, i) => (
        <T key={i} x={x(i)} y={112} size={8}>
          {m}
        </T>
      ))}
    </svg>
  );
}

function GasStorage() {
  const months = ['A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D', 'J', 'F', 'M'];
  const x = (i: number) => 30 + i * 23;
  const fill = [94, 87, 78, 67, 56, 46, 39, 38, 48, 64, 79, 90];
  return (
    <svg viewBox="0 0 300 120">
      <T x={150} y={12} fill={C}>A storage year (illustrative)</T>
      <line x1={24} y1={100} x2={290} y2={100} stroke={D} />
      <line x1={x(6) - 4} y1={37} x2={x(8) + 4} y2={37} stroke={B} strokeDasharray="3 3" />
      <T x={x(7)} y={29} size={8} fill={B}>EU 90% window</T>
      <Curve pts={fill.map((v, i) => [x(i), v] as [number, number])} color={C} />
      <T x={62} y={62} size={9} fill={M}>Inject</T>
      <T x={256} y={60} size={9} fill={M}>Withdraw</T>
      {months.map((m, i) => (
        <T key={i} x={x(i)} y={112} size={8}>
          {m}
        </T>
      ))}
    </svg>
  );
}

function FobDes() {
  return (
    <svg viewBox="0 0 300 120">
      <T x={150} y={12} fill={C}>Who carries the voyage?</T>
      <Box x={8} y={22} w={72} h={26} label="Liquefaction" />
      <Box x={114} y={22} w={72} h={26} label="Voyage" />
      <Box x={220} y={22} w={72} h={26} label="Regas" />
      <Arrow x1={80} y1={35} x2={112} y2={35} />
      <Arrow x1={186} y1={35} x2={218} y2={35} />
      <T x={8} y={71} anchor="start" fill={B} weight={600}>FOB</T>
      <Curve pts={[[80, 68], [292, 68]]} color={B} />
      <T x={186} y={80} size={8}>buyer's ship and risk from loading</T>
      <T x={8} y={101} anchor="start" fill={C} weight={600}>DES</T>
      <Curve pts={[[40, 98], [220, 98]]} color={M} dash />
      <T x={130} y={110} size={8}>seller's ship and risk to the buyer's terminal</T>
    </svg>
  );
}

function MeritOrder() {
  const blocks: [number, number, number, string][] = [
    [30, 90, 110, 'Renewables'],
    [90, 130, 104, 'Nuclear'],
    [130, 175, 90, 'Coal'],
    [175, 225, 70, 'Gas'],
    [225, 270, 40, 'Peakers'],
  ];
  return (
    <svg viewBox="0 0 300 132">
      <line x1={26} y1={116} x2={290} y2={116} stroke={D} />
      <line x1={26} y1={116} x2={26} y2={22} stroke={D} />
      <T x={30} y={16} anchor="start" size={8}>Price</T>
      {blocks.map(([a, b, top, l]) => (
        <g key={l}>
          <rect x={a} y={top} width={b - a} height={116 - top} fill="none" stroke={C} strokeWidth="1" />
          <T x={(a + b) / 2} y={127} size={8}>
            {l}
          </T>
        </g>
      ))}
      <line x1={200} y1={30} x2={200} y2={116} stroke={B} strokeWidth="1.4" />
      <T x={200} y={26} size={8} fill={B}>Evening demand</T>
      <line x1={30} y1={70} x2={200} y2={70} stroke={B} strokeDasharray="3 3" />
      <T x={84} y={64} anchor="start" size={8} fill={B}>Gas sets the price</T>
      <line x1={70} y1={30} x2={70} y2={116} stroke={R} strokeDasharray="3 3" />
      <T x={70} y={26} size={8} fill={R}>Sunny midday</T>
    </svg>
  );
}

function UsFlows() {
  return (
    <svg viewBox="0 0 300 130">
      <Box x={8} y={50} w={66} h={30} label="Permian" sub="6.6 mb/d" hi />
      <Box x={116} y={8} w={70} h={30} label="Cushing" sub="WTI delivery" />
      <Box x={196} y={56} w={96} h={30} label="Houston" sub="refining, export" />
      <Box x={96} y={94} w={92} h={30} label="Corpus Christi" sub="top crude export" />
      <Arrow x1={74} y1={56} x2={114} y2={28} />
      <Arrow x1={74} y1={66} x2={194} y2={70} />
      <Arrow x1={60} y1={80} x2={94} y2={100} />
      <Arrow x1={180} y1={38} x2={214} y2={56} color={D} />
      <Arrow x1={188} y1={110} x2={222} y2={110} />
      <Arrow x1={262} y1={86} x2={262} y2={100} />
      <T x={226} y={113} anchor="start" fill={B}>Exports</T>
    </svg>
  );
}

function GenevaFlows() {
  return (
    <svg viewBox="0 0 300 132">
      <Box x={8} y={6} w={80} h={22} label="North Sea" />
      <Box x={8} y={36} w={80} h={22} label="West Africa" />
      <Box x={8} y={66} w={80} h={22} label="Middle East" />
      <Box x={8} y={96} w={80} h={22} label="Russia" />
      <Box x={212} y={10} w={80} h={24} label="Europe" hi />
      <Box x={212} y={52} w={80} h={24} label="India" hi />
      <Box x={212} y={94} w={80} h={24} label="China" hi />
      <Arrow x1={88} y1={17} x2={210} y2={20} />
      <Arrow x1={88} y1={47} x2={210} y2={26} />
      <Arrow x1={88} y1={47} x2={210} y2={58} />
      <Arrow x1={88} y1={77} x2={210} y2={66} />
      <Arrow x1={88} y1={77} x2={210} y2={100} />
      <Arrow x1={88} y1={107} x2={210} y2={71} color={R} dash />
      <Arrow x1={88} y1={107} x2={210} y2={110} color={R} dash />
      <T x={150} y={129} size={8} fill={R}>Russian crude since 2022: India, China, Turkey</T>
    </svg>
  );
}

function HormuzBypass() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={100} y={6} w={100} h={26} label="Gulf producers" hi />
      <Arrow x1={150} y1={32} x2={150} y2={58} color={R} />
      <T x={156} y={49} anchor="start" size={8} fill={R}>20 mb/d</T>
      <Box x={112} y={60} w={76} h={28} label="Hormuz" sub="chokepoint" />
      <Arrow x1={100} y1={26} x2={56} y2={60} />
      <Box x={6} y={62} w={92} h={28} label="Yanbu" sub="East-West line" />
      <Arrow x1={200} y1={26} x2={248} y2={60} />
      <Box x={202} y={62} w={92} h={28} label="Fujairah" sub="Habshan line" />
      <T x={150} y={110} size={8}>Bypass pipelines replaced part of the flow in 2026</T>
    </svg>
  );
}

function LngAdp() {
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const x = (i: number) => 30 + i * 22;
  return (
    <svg viewBox="0 0 300 124">
      <Box x={6} y={8} w={88} h={32} label="SPA" sub="ACQ, price, terms" hi />
      <Arrow x1={94} y1={24} x2={104} y2={24} />
      <Box x={106} y={8} w={88} h={32} label="ADP" sub="yearly slots" />
      <Arrow x1={194} y1={24} x2={204} y2={24} />
      <Box x={206} y={8} w={88} h={32} label="Cargo" sub="ship, dates, size" />
      <line x1={22} y1={80} x2={286} y2={80} stroke={D} />
      {months.map((m, i) => (
        <g key={i}>
          <circle cx={x(i) - 5} cy={70} r={3} fill={B} />
          <circle cx={x(i) + 5} cy={70} r={3} fill={B} />
          <T x={x(i)} y={93} size={8}>
            {m}
          </T>
        </g>
      ))}
      <T x={150} y={60} size={8} fill={C}>One contract year: 24 cargo slots</T>
      <T x={150} y={114} size={8}>Illustrative. Take-or-pay applies to the yearly total.</T>
    </svg>
  );
}

function DubaiPartials() {
  const sq: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) sq.push([10 + c * 16, 30 + r * 16]);
  const grades = ['Dubai', 'Oman', 'Upper Zakum', 'al-Shaheen', 'Murban'];
  return (
    <svg viewBox="0 0 300 124">
      <T x={8} y={20} anchor="start" size={8} fill={C}>20 partials of 25 kb</T>
      {sq.map(([a, b], i) => (
        <rect key={i} x={a} y={b} width={12} height={12} fill="none" stroke={B} strokeWidth="1" />
      ))}
      <Arrow x1={92} y1={60} x2={112} y2={60} />
      <Box x={114} y={44} w={70} h={32} label="Cargo" sub="500 kb" hi />
      <Arrow x1={184} y1={60} x2={202} y2={60} />
      <T x={206} y={26} anchor="start" size={8} fill={C}>Seller picks:</T>
      {grades.map((g, i) => (
        <T key={g} x={206} y={40 + i * 13} anchor="start" size={8}>
          {g}
        </T>
      ))}
      <T x={150} y={116} size={8}>The cheapest grade in the basket sets Dubai</T>
    </svg>
  );
}

export const FIGURES_ENERGY: Record<string, () => React.ReactElement> = {
  'energy-refinery': Refinery,
  'energy-product-seasons': ProductSeasons,
  'energy-gas-storage': GasStorage,
  'energy-fob-des': FobDes,
  'energy-merit-order': MeritOrder,
  'energy-us-flows': UsFlows,
  'energy-geneva-flows': GenevaFlows,
  'energy-hormuz-bypass': HormuzBypass,
  'energy-lng-adp': LngAdp,
  'energy-dubai-partials': DubaiPartials,
};
