/* Figures for the quality section. Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';

void Curve;

/* Crude grades plotted by sulphur (x) and API gravity (y). */
function CrudeMap() {
  const x = (s: number) => 40 + s * 60;
  const y = (api: number) => 118 - (api - 15) * 3.2;
  const pts: [string, number, number, number, 'start' | 'end'][] = [
    ['WTI Midland', 42.4, 0.12, 0, 'start'],
    ['Brent', 38, 0.4, 0, 'start'],
    ['Urals', 31.5, 1.6, 0, 'end'],
    ['Arab Light', 33, 2.0, 0, 'start'],
    ['Dubai', 31, 2.0, 1, 'start'],
    ['Maya', 21.8, 3.3, 0, 'end'],
    ['WCS', 21, 3.65, 1, 'end'],
  ];
  return (
    <svg viewBox="0 0 300 140">
      <line x1={40} y1={20} x2={40} y2={118} stroke={D} strokeWidth="1" />
      <line x1={40} y1={118} x2={285} y2={118} stroke={D} strokeWidth="1" />
      <line x1={70} y1={20} x2={70} y2={118} stroke={D} strokeWidth="0.6" strokeDasharray="2 3" />
      <T x={18} y={24} size={8}>45°</T>
      <T x={18} y={116} size={8}>15°</T>
      <T x={18} y={70} size={8}>API</T>
      <T x={40} y={130} size={8}>0%</T>
      <T x={160} y={130} size={8}>sulphur 2%</T>
      <T x={280} y={130} size={8}>4%</T>
      <T x={72} y={14} size={8} fill={B} anchor="start">0.5% S: sweet | sour</T>
      {pts.map(([n, api, s, dy, a]) => (
        <g key={n}>
          <circle cx={x(s)} cy={y(api)} r={3} fill={n === 'WCS' || n === 'Maya' ? R : n === 'WTI Midland' || n === 'Brent' ? B : C} />
          <T x={x(s) + (a === 'start' ? 6 : -6)} y={y(api) + 3 + dy * 6} anchor={a} size={8} fill={C}>
            {n}
          </T>
        </g>
      ))}
      <T x={240} y={30} size={8}>light, sweet: top left</T>
      <T x={240} y={42} size={8}>heavy, sour: bottom right</T>
    </svg>
  );
}

/* Three ways for a ship to comply with IMO 2020. */
function Imo2020() {
  return (
    <svg viewBox="0 0 300 120">
      <T x={150} y={14} fill={C}>IMO 2020: max 0.50% sulphur outside ECAs</T>
      <Box x={4} y={30} w={84} h={36} label="VLSFO" sub="≤ 0.50% S" hi />
      <Box x={94} y={30} w={112} h={36} label="HSFO + scrubber" sub="up to 3.5% S" />
      <Box x={212} y={30} w={84} h={36} label="MGO / LNG" sub="≤ 0.10% in ECAs" />
      <T x={46} y={84} size={8}>most ships burn it</T>
      <T x={150} y={84} size={8}>exhaust is cleaned</T>
      <T x={254} y={84} size={8}>cleaner, dearer</T>
      <T x={150} y={106} size={8} fill={R}>Without a scrubber, even carrying HSFO as fuel is banned</T>
    </svg>
  );
}

/* LNG cargo energy: volume x density x GCV. */
function LngEnergy() {
  return (
    <svg viewBox="0 0 300 120">
      <T x={150} y={14} fill={C}>What the LNG buyer pays for</T>
      <Box x={6} y={28} w={66} h={36} label="Volume" sub="m³ (CTMS)" />
      <T x={80} y={50} fill={C}>×</T>
      <Box x={88} y={28} w={66} h={36} label="Density" sub="kg/m³" />
      <T x={162} y={50} fill={C}>×</T>
      <Box x={170} y={28} w={56} h={36} label="GCV" sub="per kg" />
      <Arrow x1={230} y1={46} x2={244} y2={46} />
      <Box x={246} y={28} w={50} h={36} label="MMBtu" hi />
      <T x={39} y={80} size={8}>gauged before</T>
      <T x={39} y={91} size={8}>and after</T>
      <T x={121} y={80} size={8}>from composition</T>
      <T x={121} y={91} size={8}>(gas chromatograph)</T>
      <T x={198} y={80} size={8}>lean or rich</T>
      <T x={150} y={112} size={8} fill={M}>less gas returned to shore, ± gas burnt by the ship</T>
    </svg>
  );
}

/* From mine to LME warrant: only listed brands get in. */
function LmeBrand() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={6} y={20} w={70} h={34} label="Concentrate" sub="20-30% Cu" />
      <Arrow x1={78} y1={37} x2={96} y2={37} />
      <Box x={98} y={20} w={70} h={34} label="Smelter" sub="refinery" />
      <Arrow x1={170} y1={37} x2={188} y2={37} />
      <Box x={190} y={20} w={104} h={34} label="Cathode, brand X" sub="Cu-CATH-1" hi />
      <Arrow x1={242} y1={56} x2={242} y2={76} />
      <Box x={190} y={78} w={104} h={34} label="LME warrant" sub="listed brand only" hi />
      <Box x={20} y={78} w={130} h={34} label="Off-warrant sale" sub="unlisted brand, discount" />
      <Arrow x1={210} y1={56} x2={140} y2={76} color={R} dash />
      <T x={112} y={68} size={8} fill={R}>not listed</T>
    </svg>
  );
}

/* Ship vs shore figures and the VEF. */
function ShipShore() {
  return (
    <svg viewBox="0 0 300 130">
      <T x={150} y={14} fill={C}>Load port: three numbers for one cargo</T>
      <Box x={10} y={26} w={84} h={34} label="Shore tanks" sub="1,000,000 bbl" hi />
      <Box x={108} y={26} w={84} h={34} label="Ship − OBQ" sub="997,000 bbl" />
      <Box x={206} y={26} w={84} h={34} label="Ship ÷ VEF" sub="0.9975 → 999,500" />
      <Arrow x1={192} y1={43} x2={204} y2={43} />
      <T x={52} y={76} size={8}>goes on the B/L</T>
      <T x={150} y={76} size={8}>ship figure, OBQ out</T>
      <T x={248} y={76} size={8}>adjusted ship figure</T>
      <line x1={10} y1={88} x2={290} y2={88} stroke={D} strokeWidth="0.8" />
      <T x={150} y={104} size={8.5} fill={C}>Gap after VEF: 500 bbl (0.05%), within normal tolerance</T>
      <T x={150} y={120} size={8} fill={R}>A big gap: issue a letter of protest before the ship sails</T>
    </svg>
  );
}

/* Umpire process for concentrate assays. */
function Umpire() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={110} y={6} w={80} h={28} label="Sample" sub="split in 3+" />
      <Arrow x1={130} y1={36} x2={60} y2={50} />
      <Arrow x1={170} y1={36} x2={240} y2={50} />
      <Box x={10} y={52} w={100} h={30} label="Seller's assay" sub="Cu 28.10%" />
      <Box x={190} y={52} w={100} h={30} label="Buyer's assay" sub="Cu 27.85%" />
      <T x={150} y={64} size={8}>gap 0.25%</T>
      <T x={150} y={76} size={8}>limit 0.20%</T>
      <Arrow x1={150} y1={80} x2={150} y2={92} color={R} />
      <Box x={95} y={94} w={110} h={24} label="Umpire lab decides" hi />
    </svg>
  );
}


/* Blending two fuel oils to land on 0.50% sulphur. */
function Blend() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={8} y={14} w={86} h={34} label="A: 0.30% S" sub="71,400 t, dearer" />
      <Box x={8} y={66} w={86} h={34} label="B: 1.00% S" sub="28,600 t, cheaper" />
      <Arrow x1={96} y1={31} x2={150} y2={52} />
      <Arrow x1={96} y1={83} x2={150} y2={62} />
      <Box x={152} y={40} w={92} h={34} label="Blend 0.50% S" sub="100,000 t, on spec" hi />
      <T x={272} y={52} size={8} fill={C}>more B:</T>
      <T x={272} y={63} size={8} fill={R}>off-spec</T>
      <T x={198} y={94} size={8}>less B: giveaway</T>
      <T x={198} y={112} size={8}>(0.50 − 0.30) ÷ (1.00 − 0.30) = 28.6% B</T>
    </svg>
  );
}

export const FIGURES_QUALITY: Record<string, () => React.ReactElement> = {
  'quality-crude-map': CrudeMap,
  'quality-imo-2020': Imo2020,
  'quality-lng-energy': LngEnergy,
  'quality-lme-brand': LmeBrand,
  'quality-ship-shore': ShipShore,
  'quality-umpire': Umpire,
  'quality-blend': Blend,
};
