/* Small line-drawn infographics for the real-world cards. Brass for the trader, cream for things, dim for structure. */

const B = '#C9A961';
const C = '#F2EBDD';
const D = '#6E675A';
const M = '#A79F8F';
const R = '#B8432F';

const T = ({ x, y, children, anchor = 'middle', fill = M, size = 9, weight = 400 }: { x: number; y: number; children: React.ReactNode; anchor?: 'start' | 'middle' | 'end'; fill?: string; size?: number; weight?: number }) => (
  <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize={size * 1.12} fontWeight={weight} fontFamily="var(--font-sans), sans-serif">
    {children}
  </text>
);

const Arrow = ({ x1, y1, x2, y2, color = B, dash }: { x1: number; y1: number; x2: number; y2: number; color?: string; dash?: boolean }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 5;
  const p = `${x2},${y2} ${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)} ${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}`;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.2" strokeDasharray={dash ? '3 3' : undefined} />
      <polygon points={p} fill={color} />
    </g>
  );
};

const Box = ({ x, y, w, h, label, sub, hi }: { x: number; y: number; w: number; h: number; label: string; sub?: string; hi?: boolean }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={hi ? '#1C1A12' : 'none'} stroke={hi ? B : D} strokeWidth="1.2" />
    <T x={x + w / 2} y={y + (sub ? h / 2 - 1 : h / 2 + 3)} fill={hi ? C : C} size={10} weight={500}>
      {label}
    </T>
    {sub && (
      <T x={x + w / 2} y={y + h / 2 + 11} size={8}>
        {sub}
      </T>
    )}
  </g>
);

function TwoContracts() {
  return (
    <svg viewBox="0 0 300 96">
      <Box x={4} y={30} w={74} h={36} label="Producer" sub="sells FOB" />
      <Box x={113} y={30} w={74} h={36} label="Trader" sub="owns the cargo" hi />
      <Box x={222} y={30} w={74} h={36} label="Refinery" sub="buys DES" />
      <Arrow x1={80} y1={48} x2={111} y2={48} />
      <Arrow x1={189} y1={48} x2={220} y2={48} />
      <T x={96} y={22} size={8} fill={B}>contract 1</T>
      <T x={205} y={22} size={8} fill={B}>contract 2</T>
      <T x={150} y={88} size={8}>Over the counter: two bilateral deals, no exchange</T>
    </svg>
  );
}

function ThreeTransformations() {
  return (
    <svg viewBox="0 0 300 110">
      {/* space */}
      <circle cx="22" cy="40" r="4" fill={C} />
      <circle cx="78" cy="40" r="4" fill={B} />
      <Arrow x1={28} y1={40} x2={72} y2={40} dash />
      <T x={22} y={56} size={8}>$70</T>
      <T x={78} y={56} size={8} fill={B}>$73</T>
      <T x={50} y={90} fill={C} size={10} weight={500}>Space</T>
      <T x={50} y={102} size={8}>ship it</T>
      {/* time */}
      <rect x="128" y="26" width="22" height="28" fill="none" stroke={C} strokeWidth="1.2" />
      <line x1="128" y1="36" x2="150" y2="36" stroke={B} />
      <Arrow x1={154} y1={40} x2={176} y2={40} dash />
      <T x={139} y={66} size={8}>now</T>
      <T x={168} y={66} size={8} fill={B}>+6 mo</T>
      <T x={152} y={90} fill={C} size={10} weight={500}>Time</T>
      <T x={152} y={102} size={8}>store it</T>
      {/* form */}
      <circle cx="226" cy="30" r="6" fill="none" stroke={C} />
      <circle cx="226" cy="52" r="6" fill="none" stroke={M} />
      <Arrow x1={234} y1={34} x2={262} y2={40} />
      <Arrow x1={234} y1={50} x2={262} y2={42} />
      <circle cx="272" cy="41" r="8" fill="#1C1A12" stroke={B} />
      <T x={250} y={90} fill={C} size={10} weight={500}>Form</T>
      <T x={250} y={102} size={8}>blend it</T>
    </svg>
  );
}

function FoundingTimeline() {
  const firms: [string, number][] = [['Vitol', 1966], ['Glencore', 1974], ['Trafigura', 1993], ['Centalion', 2000], ['Mercuria', 2004]];
  const x = (y: number) => 24 + ((y - 1960) / (2010 - 1960)) * 252;
  return (
    <svg viewBox="0 0 300 104">
      <line x1="14" y1="52" x2="290" y2="52" stroke={D} strokeWidth="1.2" />
      {firms.map(([n, y], i) => {
        const up = i % 2 === 0;
        return (
          <g key={n}>
            <line x1={x(y)} y1={52} x2={x(y)} y2={up ? 36 : 68} stroke={B} strokeWidth="0.8" />
            <circle cx={x(y)} cy={52} r="4" fill={B} />
            <T x={x(y)} y={up ? 18 : 84} fill={C} size={9.5} weight={500}>{n}</T>
            <T x={x(y)} y={up ? 30 : 96} size={8} fill={B}>{y}</T>
          </g>
        );
      })}
    </svg>
  );
}

function ValueChain() {
  return (
    <svg viewBox="0 0 300 100">
      <Box x={4} y={30} w={84} h={36} label="Upstream" sub="wells, mines" />
      <Box x={108} y={30} w={84} h={36} label="Midstream" sub="ships, tanks" hi />
      <Box x={212} y={30} w={84} h={36} label="Downstream" sub="plants" />
      <Arrow x1={90} y1={48} x2={106} y2={48} />
      <Arrow x1={194} y1={48} x2={210} y2={48} />
      <T x={150} y={20} fill={B} size={9} weight={500}>the trader&apos;s home</T>
      <T x={150} y={90} size={8}>Buy at the source, move and store, sell to the plant</T>
    </svg>
  );
}

function Distillation() {
  const cuts: [string, string][] = [['LPG', 'lightest'], ['Gasoline / naphtha', ''], ['Jet / kerosene', ''], ['Diesel / gasoil', ''], ['Fuel oil, residue', 'heaviest']];
  return (
    <svg viewBox="0 0 300 130">
      <path d="M70 10 h34 v108 h-34 z" fill="none" stroke={C} strokeWidth="1.2" />
      {cuts.map(([n, s], i) => {
        const y = 22 + i * 22;
        return (
          <g key={n}>
            <line x1="104" y1={y} x2="150" y2={y} stroke={i === 4 ? M : B} strokeWidth="1.2" />
            <circle cx="152" cy={y} r="2" fill={i === 4 ? M : B} />
            <T x={160} y={y + 3} anchor="start" fill={C} size={9}>{n}</T>
            {s && <T x={292} y={y + 3} anchor="end" size={8}>{s}</T>}
          </g>
        );
      })}
      <Arrow x1={14} y1={100} x2={68} y2={100} color={C} />
      <T x={36} y={92} size={8}>crude in</T>
      <T x={87} y={8} size={8} fill={D}>light ↑</T>
      <T x={87} y={128} size={8} fill={D}>heavy ↓</T>
    </svg>
  );
}

function CopperPurity() {
  const steps: [string, string, number][] = [['Ore', '< 2%', 0.06], ['Concentrate', '20–30%', 0.3], ['Blister', '98–99%', 0.8], ['Anode', '≈ 99.5%', 0.9], ['Cathode', '99.99%', 1]];
  return (
    <svg viewBox="0 0 300 120">
      {steps.map(([n, p, v], i) => {
        const x = 8 + i * 58;
        const h = 8 + v * 64;
        return (
          <g key={n}>
            <rect x={x} y={84 - h} width="44" height={h} fill={i === 4 ? '#1C1A12' : 'none'} stroke={i === 4 ? B : i === 0 ? D : M} strokeWidth="1.2" />
            <T x={x + 22} y={80 - h} size={8} fill={B}>{p}</T>
            <T x={x + 22} y={98} fill={C} size={8.5} weight={500}>{n}</T>
            {i < 4 && <Arrow x1={x + 46} y1={110} x2={x + 56} y2={110} color={D} />}
          </g>
        );
      })}
    </svg>
  );
}

function LngChain() {
  return (
    <svg viewBox="0 0 300 104">
      <Box x={4} y={24} w={70} h={36} label="Liquefy" sub="−162 °C" />
      <Box x={115} y={24} w={70} h={36} label="Ship" sub="1/600 volume" hi />
      <Box x={226} y={24} w={70} h={36} label="Regasify" sub="into the grid" />
      <Arrow x1={76} y1={42} x2={113} y2={42} />
      <Arrow x1={187} y1={42} x2={224} y2={42} />
      <path d="M118 78 q32 -10 64 0" fill="none" stroke={B} strokeDasharray="3 3" />
      <T x={39} y={84} size={8}>e.g. US Gulf, Qatar</T>
      <T x={261} y={84} size={8}>e.g. Europe, Asia</T>
    </svg>
  );
}

const MAP_DOTS: Record<string, [number, number]> = {
  Houston: [62, 62],
  London: [142, 34],
  Geneva: [150, 44],
  Dubai: [198, 66],
  Singapore: [244, 86],
};

function WorldFrame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 300 120">
      {/* rough continents as soft outlines */}
      <path d="M20 30 q30 -14 70 -4 q8 20 -10 34 q-20 6 -26 26 q-14 -8 -14 -28 q-18 -10 -20 -28z" fill="none" stroke="#2E2C27" />
      <path d="M80 86 q14 4 18 18 q-6 14 -14 14 q-6 -16 -4 -32z" fill="none" stroke="#2E2C27" />
      <path d="M128 24 q40 -12 110 -2 q22 14 8 30 q-30 4 -40 18 q-20 -4 -36 6 q-14 -10 -30 -6 q-14 -12 -12 -46z" fill="none" stroke="#2E2C27" />
      <path d="M140 66 q22 -4 36 6 q4 26 -14 44 q-20 -10 -22 -50z" fill="none" stroke="#2E2C27" />
      <path d="M236 92 q30 -2 40 12 q-10 12 -34 6z" fill="none" stroke="#2E2C27" />
      {children}
    </svg>
  );
}

function HubMap() {
  return (
    <WorldFrame>
      {Object.entries(MAP_DOTS).map(([n, [x, y]]) => (
        <g key={n}>
          <circle cx={x} cy={y} r={n === 'Geneva' || n === 'Houston' ? 4 : 3} fill={n === 'Geneva' || n === 'Houston' ? B : C} />
          <T x={x + (n === 'London' ? -6 : 6)} y={y + (n === 'London' ? -4 : 4)} anchor={n === 'London' ? 'end' : 'start'} fill={n === 'Geneva' || n === 'Houston' ? B : C} size={9}>
            {n}
          </T>
        </g>
      ))}
    </WorldFrame>
  );
}

function StorageHubs() {
  const pts: [string, number, number][] = [['Cushing', 54, 52], ['US Gulf Coast', 62, 66], ['ARA', 146, 34], ['Fujairah', 204, 64], ['Singapore', 244, 86]];
  return (
    <WorldFrame>
      {pts.map(([n, x, y]) => (
        <g key={n}>
          <rect x={x - 3} y={y - 3} width="6" height="6" fill="none" stroke={B} strokeWidth="1.4" />
          <T x={x + (n === 'Cushing' ? -6 : 7)} y={y + 3} anchor={n === 'Cushing' ? 'end' : 'start'} fill={C} size={9}>{n}</T>
        </g>
      ))}
    </WorldFrame>
  );
}

function Clearing() {
  return (
    <svg viewBox="0 0 300 100">
      <Box x={4} y={30} w={70} h={34} label="Buyer" />
      <Box x={104} y={24} w={92} h={46} label="Clearing house" sub="the CCP" hi />
      <Box x={226} y={30} w={70} h={34} label="Seller" />
      <Arrow x1={76} y1={42} x2={102} y2={42} />
      <Arrow x1={102} y1={54} x2={76} y2={54} color={D} />
      <Arrow x1={224} y1={42} x2={198} y2={42} />
      <Arrow x1={198} y1={54} x2={224} y2={54} color={D} />
      <T x={150} y={88} size={8}>Both sides post margin. Price moves → margin calls the same day.</T>
      <T x={89} y={18} size={8} fill={R}>margin</T>
      <T x={211} y={18} size={8} fill={R}>margin</T>
    </svg>
  );
}

function PlattsWindow() {
  const x = (h: number) => 20 + ((h - 15) / 2) * 260;
  return (
    <svg viewBox="0 0 300 96">
      <line x1="20" y1="44" x2="280" y2="44" stroke={D} strokeWidth="1.2" />
      <rect x={x(16)} y={32} width={x(16.5) - x(16)} height={24} fill="#1C1A12" stroke={B} />
      <T x={(x(16) + x(16.5)) / 2} y={24} fill={B} size={9} weight={500}>the window</T>
      {[15, 16, 16.5, 17].map((h) => (
        <T key={h} x={x(h)} y={70} size={8} fill={h === 16 || h === 16.5 ? C : D}>
          {`${Math.floor(h)}:${h % 1 ? '30' : '00'}`}
        </T>
      ))}
      <T x={150} y={90} size={8} fill={D}>London time, Brent complex</T>
    </svg>
  );
}

function HedgerSpeculator() {
  return (
    <svg viewBox="0 0 300 100">
      <Box x={4} y={30} w={92} h={36} label="Producer" sub="hedger: sells" />
      <Box x={204} y={30} w={92} h={36} label="Hedge fund" sub="speculator: buys" />
      <Box x={118} y={36} w={64} h={24} label="Futures" hi />
      <Arrow x1={98} y1={48} x2={116} y2={48} />
      <Arrow x1={202} y1={48} x2={184} y2={48} />
      <T x={50} y={84} size={8}>locks in a price</T>
      <T x={250} y={84} size={8}>takes the price risk</T>
    </svg>
  );
}

function PrimarySecondary() {
  const rows: [string, string, string][] = [['Crude oil', 'Refinery', 'Diesel, jet'], ['Concentrate', 'Smelter', 'Cathode']];
  return (
    <svg viewBox="0 0 300 100">
      <T x={45} y={12} size={8} fill={B}>PRIMARY</T>
      <T x={255} y={12} size={8} fill={B}>SECONDARY</T>
      {rows.map(([a, p, c], i) => {
        const y = 22 + i * 40;
        return (
          <g key={a}>
            <Box x={4} y={y} w={82} h={28} label={a} />
            <Box x={118} y={y} w={64} h={28} label={p} hi />
            <Box x={214} y={y} w={82} h={28} label={c} />
            <Arrow x1={88} y1={y + 14} x2={116} y2={y + 14} />
            <Arrow x1={184} y1={y + 14} x2={212} y2={y + 14} />
          </g>
        );
      })}
    </svg>
  );
}

function OfficeMap() {
  const cols: [string, string[], boolean][] = [
    ['Front', ['Traders', 'Originators', 'TAs, analysts'], true],
    ['Middle', ['Risk', 'Product control', 'Confirmations'], false],
    ['Back', ['Operations', 'Settlements', 'Claims'], false],
  ];
  return (
    <svg viewBox="0 0 300 110">
      {cols.map(([h, items, hi], i) => {
        const x = 4 + i * 100;
        return (
          <g key={h}>
            <rect x={x} y={6} width="92" height="98" fill={hi ? '#1C1A12' : 'none'} stroke={hi ? B : D} strokeWidth="1.2" />
            <T x={x + 46} y={24} fill={hi ? B : C} size={10} weight={600}>{h.toUpperCase()}</T>
            {items.map((it, j) => (
              <T key={it} x={x + 46} y={48 + j * 18} fill={C} size={9}>{it}</T>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function TradeLifecycle() {
  const steps = ['KYC', 'Negotiate', 'Recap', 'Book', 'Operate', 'Invoice', 'Claims'];
  return (
    <svg viewBox="0 0 300 100">
      <line x1="12" y1="44" x2="290" y2="44" stroke={D} strokeWidth="1.2" />
      {steps.map((s, i) => {
        const x = 18 + i * 44;
        return (
          <g key={s}>
            <circle cx={x} cy={44} r="4" fill={i === 0 ? B : C} />
            <T x={x} y={i % 2 ? 66 : 30} fill={C} size={8.5}>{s}</T>
          </g>
        );
      })}
      <rect x={62} y={78} width={222} height={6} fill="none" stroke={B} />
      <rect x={62} y={78} width={222} height={6} fill={B} opacity="0.25" />
      <T x={62} y={96} anchor="start" size={8} fill={B}>hedge from the moment the price is fixed</T>
    </svg>
  );
}

function TimeZones() {
  // working hours in UTC (winter)
  const rows: [string, number, number][] = [['Singapore', 0, 10], ['Geneva', 7, 17], ['Houston', 13, 23]];
  const x = (h: number) => 70 + (h / 24) * 222;
  return (
    <svg viewBox="0 0 300 104">
      {[0, 6, 12, 18, 24].map((h) => (
        <g key={h}>
          <line x1={x(h)} y1={8} x2={x(h)} y2={80} stroke="#2A2824" />
          <T x={x(h)} y={94} size={8} fill={D}>{`${h}:00`}</T>
        </g>
      ))}
      {rows.map(([n, a, b], i) => (
        <g key={n}>
          <T x={64} y={24 + i * 24} anchor="end" fill={C} size={9}>{n}</T>
          <rect x={x(a)} y={14 + i * 24} width={x(b) - x(a)} height={14} fill={i === 1 ? '#1C1A12' : 'none'} stroke={i === 1 ? B : M} />
        </g>
      ))}
      <T x={292} y={104} anchor="end" size={7.5} fill={D}>desk hours, UTC, winter</T>
    </svg>
  );
}

function PositionReport() {
  const bars: [string, number][] = [['Mar', 600], ['Apr', 50], ['May', -550], ['Jun', -100]];
  const y0 = 52;
  return (
    <svg viewBox="0 0 300 110">
      <line x1="20" y1={y0} x2="290" y2={y0} stroke={D} strokeWidth="1.2" />
      {bars.map(([m, v], i) => {
        const x = 40 + i * 64;
        const h = (Math.abs(v) / 600) * 38;
        return (
          <g key={m}>
            <rect x={x} y={v >= 0 ? y0 - h : y0} width="34" height={Math.max(h, 1)} fill={v >= 0 ? '#1C1A12' : 'none'} stroke={v >= 0 ? B : R} strokeWidth="1.2" />
            <T x={x + 17} y={v >= 0 ? y0 - h - 4 : y0 + h + 10} size={8} fill={v >= 0 ? B : R}>{`${v > 0 ? '+' : ''}${v} kb`}</T>
            <T x={x + 17} y={106} size={8.5} fill={C}>{m}</T>
          </g>
        );
      })}
    </svg>
  );
}

export const FIGURES: Record<string, () => React.ReactElement> = {
  'two-contracts': TwoContracts,
  'three-transformations': ThreeTransformations,
  'founding-timeline': FoundingTimeline,
  'value-chain': ValueChain,
  distillation: Distillation,
  'copper-purity': CopperPurity,
  'lng-chain': LngChain,
  'hub-map': HubMap,
  'storage-hubs': StorageHubs,
  clearing: Clearing,
  'platts-window': PlattsWindow,
  'hedger-speculator': HedgerSpeculator,
  'primary-secondary': PrimarySecondary,
  'office-map': OfficeMap,
  'trade-lifecycle': TradeLifecycle,
  'time-zones': TimeZones,
  'position-report': PositionReport,
};
