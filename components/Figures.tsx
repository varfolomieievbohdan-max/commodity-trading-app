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
          <T x={x(h)} y={94} anchor={h === 24 ? "end" : h === 0 ? "start" : "middle"} size={8} fill={D}>{`${h}:00`}</T>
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

const Curve = ({ pts, color, dash }: { pts: [number, number][]; color: string; dash?: boolean }) => (
  <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth="1.6" strokeDasharray={dash ? '4 3' : undefined} />
);

function ForwardCurves() {
  const xs = [30, 80, 130, 180, 230, 280];
  return (
    <svg viewBox="0 0 300 110">
      <line x1="24" y1="90" x2="290" y2="90" stroke={D} />
      <Curve pts={xs.map((x, i) => [x, 24 + i * i * 2.2] as [number, number])} color={B} />
      <Curve pts={xs.map((x, i) => [x, 80 - i * 9] as [number, number])} color={C} dash />
      <T x={286} y={84} anchor="end" fill={B} size={9}>backwardation</T>
      <T x={286} y={28} anchor="end" fill={C} size={9}>contango</T>
      <T x={30} y={104} anchor="start" size={8} fill={D}>prompt</T>
      <T x={280} y={104} anchor="end" size={8} fill={D}>later months →</T>
    </svg>
  );
}

function FlatSpread() {
  return (
    <svg viewBox="0 0 300 100">
      <line x1="20" y1="80" x2="290" y2="80" stroke={D} />
      <Curve pts={[[40, 50], [270, 46]]} color={D} dash />
      <Curve pts={[[40, 30], [270, 26]]} color={C} />
      <circle cx="90" cy="29" r="4" fill={B} />
      <circle cx="220" cy="27" r="4" fill={R} />
      <T x={90} y={18} fill={B} size={9}>long Mar</T>
      <T x={220} y={16} fill={R} size={9}>short Apr</T>
      <T x={155} y={96} size={8}>curve shifts up together → P&L ≈ 0</T>
    </svg>
  );
}

function BidOffer() {
  return (
    <svg viewBox="0 0 300 90">
      <rect x={20} y={30} width={110} height={28} fill="#1C1A12" stroke={B} />
      <rect x={170} y={30} width={110} height={28} fill="none" stroke={C} />
      <T x={75} y={48} fill={B} size={11} weight={600}>Bid 70.10</T>
      <T x={225} y={48} fill={C} size={11} weight={600}>Offer 70.30</T>
      <T x={150} y={22} size={8.5} fill={M}>spread 0.20</T>
      <line x1={130} y1={26} x2={170} y2={26} stroke={M} />
      <T x={75} y={76} size={8}>you hit it to sell</T>
      <T x={225} y={76} size={8}>you lift it to buy</T>
    </svg>
  );
}

function PhysicalPaper() {
  return (
    <svg viewBox="0 0 300 100">
      <Box x={4} y={22} w={120} h={44} label="Physical cargo" sub="real barrels, ships, docs" />
      <Box x={176} y={22} w={120} h={44} label="Paper hedge" sub="futures or swaps, cash" hi />
      <line x1={126} y1={44} x2={174} y2={44} stroke={B} strokeDasharray="3 3" />
      <T x={150} y={38} size={8} fill={B}>price link</T>
      <T x={150} y={90} size={8}>long physical + short paper = flat price</T>
    </svg>
  );
}

function CallPayoff() {
  return (
    <svg viewBox="0 0 300 110">
      <line x1="24" y1="70" x2="290" y2="70" stroke={D} />
      <Curve pts={[[30, 80], [150, 80], [270, 20]]} color={B} />
      <line x1="150" y1="12" x2="150" y2="94" stroke={D} strokeDasharray="2 3" />
      <T x={150} y={104} size={8.5} fill={C}>strike</T>
      <T x={60} y={94} size={8} fill={R}>lose the premium</T>
      <T x={250} y={14} anchor="end" size={8} fill={B}>gain as price rises</T>
      <T x={286} y={66} anchor="end" size={8} fill={D}>price →</T>
    </svg>
  );
}

function Crack321() {
  return (
    <svg viewBox="0 0 300 100">
      <Box x={4} y={30} w={84} h={36} label="3 bbl crude" />
      <Box x={120} y={30} w={60} h={36} label="Refinery" hi />
      <Box x={212} y={10} w={84} h={30} label="2 bbl gasoline" />
      <Box x={212} y={56} w={84} h={30} label="1 bbl diesel" />
      <Arrow x1={90} y1={48} x2={118} y2={48} />
      <Arrow x1={182} y1={42} x2={210} y2={26} />
      <Arrow x1={182} y1={54} x2={210} y2={70} />
      <T x={150} y={96} size={8}>crack = products value − crude cost</T>
    </svg>
  );
}

function Basis() {
  return (
    <svg viewBox="0 0 300 110">
      <line x1="24" y1="96" x2="290" y2="96" stroke={D} />
      <Curve pts={[[30, 40], [80, 52], [130, 46], [180, 64], [230, 58], [280, 70]]} color={C} />
      <Curve pts={[[30, 46], [80, 56], [130, 54], [180, 66], [230, 68], [280, 76]]} color={B} dash />
      <line x1="230" y1="58" x2="230" y2="68" stroke={R} strokeWidth="2" />
      <T x={238} y={52} anchor="start" size={8} fill={R}>basis</T>
      <T x={34} y={30} anchor="start" size={8.5} fill={C}>physical</T>
      <T x={34} y={64} anchor="start" size={8.5} fill={B}>hedge</T>
    </svg>
  );
}

function Laycan() {
  const days = [8, 9, 10, 11, 12, 13, 14];
  return (
    <svg viewBox="0 0 300 90">
      {days.map((d, i) => {
        const x = 10 + i * 40;
        const inWin = d >= 10 && d <= 12;
        return (
          <g key={d}>
            <rect x={x} y={20} width="36" height="36" fill={inWin ? '#1C1A12' : 'none'} stroke={inWin ? B : D} />
            <T x={x + 18} y={43} fill={inWin ? B : C} size={11}>{d}</T>
          </g>
        );
      })}
      <T x={150} y={72} size={8.5} fill={B}>laycan 10–12 May</T>
      <T x={270} y={14} size={8} fill={R}>too late</T>
    </svg>
  );
}

function LoadCurve() {
  const hours = Array.from({ length: 24 }, (_, h) => h);
  const load = (h: number) => 50 + (h >= 8 && h < 20 ? 30 : 0) + 8 * Math.sin(((h - 6) / 24) * Math.PI * 2);
  return (
    <svg viewBox="0 0 300 110">
      <rect x={24 + (8 / 24) * 260} y={10} width={(12 / 24) * 260} height={76} fill="#1C1A12" stroke={B} strokeDasharray="3 3" />
      <rect x={24} y={60} width={260} height={26} fill="none" stroke={M} />
      <Curve pts={hours.map((h) => [24 + (h / 23) * 260, 96 - load(h)] as [number, number])} color={C} />
      <T x={154} y={22} size={8.5} fill={B}>peakload 08–20</T>
      <T x={40} y={78} anchor="start" size={8.5} fill={M}>baseload: every hour</T>
      <T x={24} y={102} anchor="start" size={8} fill={D}>00:00</T>
      <T x={284} y={102} anchor="end" size={8} fill={D}>24:00</T>
    </svg>
  );
}

function BenchmarkMap() {
  const regions: [string, number, number, string][] = [['WTI', 60, 58, 'Americas'], ['Brent', 150, 50, 'Europe, Africa'], ['Dubai/Oman', 230, 70, 'Middle East → Asia']];
  return (
    <WorldFrame>
      {regions.map(([n, x, y, s]) => (
        <g key={n}>
          <circle cx={x} cy={y} r="16" fill="#1C1A12" stroke={B} strokeDasharray="3 2" />
          <T x={x} y={y + 3} fill={B} size={9} weight={600}>{n}</T>
          <T x={x} y={y + 28} fill={C} size={8}>{s}</T>
        </g>
      ))}
    </WorldFrame>
  );
}

function PricingPeriod() {
  const days = Array.from({ length: 13 }, (_, i) => i);
  return (
    <svg viewBox="0 0 300 100">
      <line x1="12" y1="50" x2="290" y2="50" stroke={D} />
      {days.map((i) => {
        const x = 20 + i * 22;
        const priced = i >= 7 && i <= 11;
        return <rect key={i} x={x - 6} y={42} width="12" height="16" fill={priced ? '#1C1A12' : 'none'} stroke={priced ? B : D} />;
      })}
      <circle cx="20" cy="50" r="4" fill={C} />
      <T x={20} y={32} fill={C} size={8.5}>deal day</T>
      <T x={12} y={76} anchor="start" size={8}>differential fixed</T>
      <line x1={218} y1={36} x2={218} y2={64} stroke={B} strokeWidth="1.5" />
      <T x={218} y={30} fill={B} size={8.5}>B/L</T>
      <T x={218} y={80} size={8} fill={B}>pricing days: B/L ± 2</T>
    </svg>
  );
}

function Convergence() {
  return (
    <svg viewBox="0 0 300 100">
      <Curve pts={[[24, 30], [100, 38], [180, 46], [250, 52], [276, 54]]} color={B} />
      <Curve pts={[[24, 72], [100, 66], [180, 60], [250, 56], [276, 54]]} color={C} dash />
      <circle cx="276" cy="54" r="4" fill={B} />
      <T x={30} y={22} anchor="start" size={8.5} fill={B}>futures</T>
      <T x={30} y={86} anchor="start" size={8.5} fill={C}>physical</T>
      <T x={276} y={74} anchor="end" size={8} fill={D}>delivery</T>
    </svg>
  );
}

function ArbFig() {
  return (
    <svg viewBox="0 0 300 104">
      <Box x={4} y={36} w={76} h={36} label="Market A" sub="buy at $700" />
      <Box x={220} y={36} w={76} h={36} label="Market B" sub="sell at $745" hi />
      <Arrow x1={82} y1={54} x2={218} y2={54} dash />
      <T x={150} y={46} size={8.5} fill={C}>freight + costs $30</T>
      <T x={150} y={92} size={9} fill={B} weight={600}>745 − 700 − 30 = +$15: arb open</T>
    </svg>
  );
}

function ProductsArbs() {
  return (
    <WorldFrame>
      <circle cx="146" cy="36" r="3" fill={C} />
      <T x={152} y={30} anchor="start" size={8.5} fill={C}>Europe</T>
      <circle cx="78" cy="42" r="3" fill={C} />
      <T x={72} y={36} anchor="end" size={8.5} fill={C}>New York</T>
      <circle cx="62" cy="62" r="3" fill={C} />
      <T x={56} y={66} anchor="end" size={8.5} fill={C}>US Gulf</T>
      <circle cx="90" cy="96" r="3" fill={C} />
      <T x={98} y={106} anchor="start" size={8.5} fill={C}>Latin America</T>
      <path d="M142 38 Q 110 28 82 42" fill="none" stroke={B} strokeWidth="1.4" />
      <T x={112} y={24} size={8} fill={B}>gasoline</T>
      <path d="M66 64 Q 70 86 88 94" fill="none" stroke={R} strokeWidth="1.4" />
      <path d="M66 60 Q 110 70 142 40" fill="none" stroke={R} strokeWidth="1.4" strokeDasharray="3 2" />
      <T x={118} y={70} size={8} fill={R}>diesel</T>
    </WorldFrame>
  );
}

function BrentComplex() {
  const rows: [string, string][] = [['ICE Brent futures', 'cash-settled, monthly'], ['Forward Brent (cash BFOE)', 'physical, month-ahead'], ['CFDs', 'weekly Dated vs forward'], ['Dated Brent', 'cargoes loading soon']];
  return (
    <svg viewBox="0 0 300 116">
      {rows.map(([a, b], i) => (
        <g key={a}>
          <rect x={20} y={6 + i * 27} width={260} height={22} fill={i === 3 ? '#1C1A12' : 'none'} stroke={i === 3 ? B : D} />
          <T x={30} y={21 + i * 27} anchor="start" fill={C} size={9} weight={500}>{a}</T>
          <T x={270} y={21 + i * 27} anchor="end" size={8}>{b}</T>
        </g>
      ))}
    </svg>
  );
}

function DataWeek() {
  const days: [string, string[]][] = [['Mon', ['']], ['Tue', ['API', '(unofficial)']], ['Wed', ['EIA stocks']], ['Thu', ['ARA stocks']], ['Fri', ['CFTC COT', 'Rig count']]];
  return (
    <svg viewBox="0 0 300 110">
      {days.map(([d, items], i) => {
        const x = 8 + i * 58;
        return (
          <g key={d}>
            <rect x={x} y={8} width={52} height={70} fill={items[0] ? '#1C1A12' : 'none'} stroke={items[0] ? B : D} strokeWidth="1.2" />
            <T x={x + 26} y={22} fill={C} size={10} weight={500}>{d}</T>
            {items.map((it, j) => (
              <T key={it} x={x + 26} y={42 + j * 14} size={7.5} fill={items[0] ? B : D}>{it}</T>
            ))}
          </g>
        );
      })}
      <line x1="8" y1="92" x2="292" y2="92" stroke={M} strokeDasharray="3 3" />
      <T x={150} y={106} size={8} fill={M}>LME warehouse stocks: every trading day</T>
    </svg>
  );
}

function PnlExplain() {
  const steps: [string, number][] = [['Price', 180], ['Spreads', -40], ['New deals', 60], ['Costs', -25], ['FX', -5]];
  const sc = 0.32;
  const y0 = 92;
  let run = 0;
  return (
    <svg viewBox="0 0 300 116">
      <line x1="10" y1={y0} x2="292" y2={y0} stroke={D} />
      {steps.map(([k, v], i) => {
        const x = 12 + i * 47;
        const a = run;
        run += v;
        const top = y0 - Math.max(a, run) * sc;
        const h = Math.abs(v) * sc;
        return (
          <g key={k}>
            <rect x={x} y={top} width={34} height={Math.max(h, 1)} fill={v >= 0 ? '#1C1A12' : 'none'} stroke={v >= 0 ? B : R} strokeWidth="1.2" />
            <T x={x + 17} y={top - 4} size={7.5} fill={v >= 0 ? B : R}>{`${v > 0 ? '+' : ''}${v}`}</T>
            <T x={x + 17} y={106} size={7.5} fill={C}>{k}</T>
          </g>
        );
      })}
      <rect x={12 + 5 * 47} y={y0 - run * sc} width={34} height={run * sc} fill={B} />
      <T x={12 + 5 * 47 + 17} y={y0 - run * sc - 4} size={8} fill={C} weight={600}>{`+${run}`}</T>
      <T x={12 + 5 * 47 + 17} y={106} size={7.5} fill={C}>Total</T>
      <T x={12} y={12} anchor="start" size={7.5} fill={D}>$ thousands</T>
    </svg>
  );
}

function ConfirmMatch() {
  const rows: [string, string, string, boolean][] = [['Quantity', '30 kt ±5%', '30 kt ±5%', true], ['Laycan', '12–14 Mar', '12–14 Mar', true], ['Pricing', '3 days around B/L', '5 days around B/L', false], ['Payment', '30 days after B/L', '30 days after B/L', true]];
  return (
    <svg viewBox="0 0 300 118">
      <T x={130} y={12} size={8} fill={B}>our booking</T>
      <T x={232} y={12} size={8} fill={B}>their confirmation</T>
      {rows.map(([k, a, b, ok], i) => {
        const y = 20 + i * 24;
        return (
          <g key={k}>
            <rect x={4} y={y} width={292} height={20} fill={ok ? 'none' : '#2A1512'} stroke={ok ? D : R} />
            <T x={10} y={y + 14} anchor="start" size={8.5} fill={C} weight={500}>{k}</T>
            <T x={130} y={y + 14} size={8}>{a}</T>
            <T x={232} y={y + 14} size={8} fill={ok ? M : R}>{b}</T>
            <T x={290} y={y + 14} anchor="end" size={9} fill={ok ? B : R}>{ok ? '✓' : '✗'}</T>
          </g>
        );
      })}
    </svg>
  );
}

function Sensitivity() {
  const rows: [string, number][] = [['Freight ±$2/t', 90], ['Destination price ±$1/t', 45], ['Origin price ±$1/t', 45], ['Insurance, losses', 18], ['FX', 10]];
  const cx = 200;
  return (
    <svg viewBox="0 0 300 116">
      <line x1={cx} y1="4" x2={cx} y2="104" stroke={D} />
      {rows.map(([k, w], i) => {
        const y = 8 + i * 20;
        return (
          <g key={k}>
            <T x={4} y={y + 10} anchor="start" size={8} fill={i === 0 ? C : M} weight={i === 0 ? 600 : 400}>{k}</T>
            <rect x={cx - w * 0.75} y={y} width={w * 0.75} height={13} fill="none" stroke={R} />
            <rect x={cx} y={y} width={w * 0.75} height={13} fill={i === 0 ? B : '#1C1A12'} stroke={B} />
          </g>
        );
      })}
      <T x={cx} y={114} size={7.5} fill={D}>arb margin: worse ← → better</T>
    </svg>
  );
}

function NorLaytime() {
  const ev: [number, string, string][] = [[20, 'Arrives', 'NOR tendered'], [120, '+6 h', 'laytime starts'], [210, 'All fast', 'or earlier'], [282, 'Hoses off', 'laytime ends']];
  return (
    <svg viewBox="0 0 300 100">
      <line x1="14" y1="44" x2="290" y2="44" stroke={D} strokeWidth="1.2" />
      <rect x={20} y={38} width={100} height={12} fill="none" stroke={M} strokeDasharray="3 2" />
      <rect x={120} y={38} width={162} height={12} fill="#1C1A12" stroke={B} />
      <T x={70} y={34} size={7.5} fill={M}>notice period</T>
      <T x={201} y={34} size={7.5} fill={B}>laytime counts → then demurrage</T>
      {ev.map(([x, a, b]) => (
        <g key={a}>
          <line x1={x} y1={52} x2={x} y2={62} stroke={C} />
          <T x={x} y={74} size={8.5} fill={C} weight={500} anchor={x > 260 ? 'end' : x < 30 ? 'start' : 'middle'}>{a}</T>
          <T x={x} y={86} size={7.5} anchor={x > 260 ? 'end' : x < 30 ? 'start' : 'middle'}>{b}</T>
        </g>
      ))}
      <T x={150} y={14} size={8} fill={M}>whichever comes first, as the contract says</T>
    </svg>
  );
}

function PipelineBatches() {
  const b: [string, string][] = [['ULSD', B], ['Jet', C], ['Gasoline', M], ['ULSD', B], ['Gasoline', M], ['Jet', C]];
  return (
    <svg viewBox="0 0 300 96">
      <rect x={10} y={30} width={280} height={30} rx={15} fill="none" stroke={D} strokeWidth="1.4" />
      {b.map(([k, col], i) => (
        <g key={i}>
          <rect x={18 + i * 44} y={36} width={40} height={18} fill="#1C1A12" stroke={col} />
          <T x={38 + i * 44} y={48} size={7.5} fill={col}>{k}</T>
        </g>
      ))}
      <Arrow x1={20} y1={76} x2={280} y2={76} />
      <T x={20} y={22} anchor="start" size={8} fill={C}>Houston</T>
      <T x={280} y={22} anchor="end" size={8} fill={C}>New York</T>
      <T x={150} y={92} size={8}>batches move one after another; a cycle repeats every few days</T>
    </svg>
  );
}

function GasDay() {
  const row = (y: number, label: string, start: string, nom: string, x0: number) => (
    <g>
      <T x={4} y={y + 12} anchor="start" size={8.5} fill={C} weight={500}>{label}</T>
      <rect x={x0} y={y} width={150} height={18} fill="#1C1A12" stroke={B} />
      <T x={x0 + 75} y={y + 12} size={7.5} fill={B}>{`gas day ${start} → ${start}`}</T>
      <T x={4} y={y + 32} anchor="start" size={7.5}>{nom}</T>
    </g>
  );
  return (
    <svg viewBox="0 0 300 100">
      {row(10, 'US', '9:00 CT', 'Timely nomination 13:00 CT the day before', 110)}
      {row(56, 'Europe', '06:00 CET', 'Nominate to the TSO by 14:00 CET the day before', 110)}
    </svg>
  );
}

function TimeBarChain() {
  return (
    <svg viewBox="0 0 300 104">
      <line x1="14" y1="30" x2="290" y2="30" stroke={D} />
      <line x1="14" y1="70" x2="290" y2="70" stroke={D} />
      <T x={14} y={20} anchor="start" size={8} fill={C}>Our buyer can claim from us: 90 days</T>
      <rect x={14} y={24} width={270} height={12} fill="#1C1A12" stroke={B} />
      <T x={14} y={60} anchor="start" size={8} fill={C}>We can claim from our supplier: 60 days</T>
      <rect x={14} y={64} width={180} height={12} fill="#1C1A12" stroke={B} />
      <rect x={194} y={64} width={90} height={12} fill="#2A1512" stroke={R} />
      <T x={284} y={92} anchor="end" size={8} fill={R}>a claim made here cannot be passed on</T>
    </svg>
  );
}

function IncotermsRisk() {
  // load port at x=60, discharge at x=250; a bar per term shows where risk sits with the seller (cream) vs buyer (brass)
  const rows: [string, number][] = [['FOB', 60], ['CFR', 60], ['CIF', 60], ['DES / DAP', 250]];
  return (
    <svg viewBox="0 0 300 132">
      <T x={60} y={12} size={8} fill={C}>load port</T>
      <T x={250} y={12} size={8} fill={C}>discharge</T>
      <line x1={60} y1={18} x2={60} y2={112} stroke={D} strokeDasharray="2 3" />
      <line x1={250} y1={18} x2={250} y2={112} stroke={D} strokeDasharray="2 3" />
      {rows.map(([t, pass], i) => {
        const y = 26 + i * 22;
        return (
          <g key={t}>
            <T x={4} y={y + 9} anchor="start" size={8.5} fill={C} weight={500}>{t}</T>
            <rect x={60} y={y} width={pass - 60} height={12} fill="#2E2A22" stroke={C} strokeDasharray="2 2" />
            <rect x={pass} y={y} width={280 - pass} height={12} fill="#3A3220" stroke={B} />
            <circle cx={pass} cy={y + 6} r={3} fill={R} />
          </g>
        );
      })}
      <rect x={60} y={118} width={10} height={8} fill="#2E2A22" stroke={C} strokeDasharray="2 2" />
      <T x={74} y={125} anchor="start" size={8}>seller's risk</T>
      <rect x={150} y={118} width={10} height={8} fill="#3A3220" stroke={B} />
      <T x={164} y={125} anchor="start" size={8}>buyer's risk</T>
      <circle cx={252} cy={122} r={3} fill={R} />
      <T x={258} y={125} anchor="start" size={8}>passes</T>
    </svg>
  );
}

function RiskTitle() {
  return (
    <svg viewBox="0 0 300 104">
      <line x1={20} y1={50} x2={285} y2={50} stroke={D} />
      {[[30, 'contract'], [110, 'loading'], [200, 'payment'], [270, 'discharge']].map(([x, l]) => (
        <g key={l as string}>
          <circle cx={x as number} cy={50} r={3} fill={C} />
          <T x={x as number} y={66} size={8}>{l}</T>
        </g>
      ))}
      <Arrow x1={110} y1={34} x2={285} y2={34} color={B} />
      <T x={112} y={27} anchor="start" size={8.5} fill={B}>risk is the buyer's</T>
      <Arrow x1={200} y1={80} x2={285} y2={80} color={C} />
      <T x={202} y={96} anchor="start" size={8.5} fill={C}>title is the buyer's</T>
      <rect x={110} y={74} width={90} height={12} fill="#2A1512" stroke={R} />
      <T x={155} y={96} size={8} fill={R}>risk without title</T>
    </svg>
  );
}

function BlFunctions() {
  return (
    <svg viewBox="0 0 300 110">
      <rect x={118} y={10} width={64} height={84} fill="#1C1A12" stroke={B} />
      <T x={150} y={30} fill={B} size={10} weight={500}>B/L</T>
      {[44, 54, 64, 74].map((y) => <line key={y} x1={128} y1={y} x2={172} y2={y} stroke={D} />)}
      <Arrow x1={116} y1={30} x2={70} y2={22} color={M} />
      <T x={6} y={20} anchor="start" size={8.5} fill={C}>receipt</T>
      <T x={6} y={31} anchor="start" size={7.5}>"we loaded this"</T>
      <Arrow x1={116} y1={74} x2={70} y2={84} color={M} />
      <T x={6} y={84} anchor="start" size={8.5} fill={C}>carriage contract</T>
      <T x={6} y={95} anchor="start" size={7.5}>terms of the voyage</T>
      <Arrow x1={184} y1={52} x2={226} y2={52} color={B} />
      <T x={232} y={50} anchor="start" size={8.5} fill={B}>title</T>
      <T x={232} y={61} anchor="start" size={7.5}>holder can claim</T>
      <T x={232} y={71} anchor="start" size={7.5}>the cargo</T>
    </svg>
  );
}

function PaperVsShip() {
  return (
    <svg viewBox="0 0 300 100">
      <T x={6} y={22} anchor="start" size={8.5} fill={C}>ship</T>
      <rect x={60} y={14} width={110} height={12} fill="#1C1A12" stroke={B} />
      <T x={176} y={24} anchor="start" size={8} fill={B}>arrives day 10</T>
      <T x={6} y={58} anchor="start" size={8.5} fill={C}>originals</T>
      {['seller', 'bank', 'trader', 'bank', 'buyer'].map((s, i) => (
        <g key={i}>
          <rect x={60 + i * 46} y={48} width={42} height={14} fill="none" stroke={M} />
          <T x={81 + i * 46} y={58} size={7.5}>{s}</T>
        </g>
      ))}
      <line x1={170} y1={8} x2={170} y2={84} stroke={R} strokeDasharray="3 3" />
      <T x={170} y={94} size={8} fill={R}>discharge against an LOI</T>
    </svg>
  );
}

function LcFlow() {
  return (
    <svg viewBox="0 0 300 120">
      <Box x={6} y={8} w={84} h={28} label="Buyer" sub="applicant" />
      <Box x={210} y={8} w={84} h={28} label="Seller" sub="beneficiary" hi />
      <Box x={6} y={84} w={84} h={28} label="Issuing bank" />
      <Box x={210} y={84} w={84} h={28} label="Advising bank" />
      <Arrow x1={48} y1={38} x2={48} y2={82} color={M} />
      <T x={52} y={63} anchor="start" size={7.5}>1 apply</T>
      <Arrow x1={92} y1={94} x2={208} y2={94} color={M} />
      <T x={150} y={89} size={7.5}>2 LC opened</T>
      <Arrow x1={252} y1={82} x2={252} y2={38} color={M} />
      <T x={256} y={63} anchor="start" size={7.5}>3 advised</T>
      <Arrow x1={208} y1={28} x2={92} y2={28} color={C} dash />
      <T x={150} y={22} size={7.5} fill={C}>4 cargo shipped</T>
      <Arrow x1={208} y1={104} x2={92} y2={104} color={B} />
      <T x={150} y={117} size={7.5} fill={B}>5 documents in, payment out</T>
    </svg>
  );
}

export const FIGURES: Record<string, () => React.ReactElement> = {
  'incoterms-risk': IncotermsRisk,
  'risk-title': RiskTitle,
  'bl-functions': BlFunctions,
  'paper-vs-ship': PaperVsShip,
  'lc-flow': LcFlow,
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
  'forward-curves': ForwardCurves,
  'flat-spread': FlatSpread,
  'bid-offer': BidOffer,
  'physical-paper': PhysicalPaper,
  'call-payoff': CallPayoff,
  'crack-321': Crack321,
  basis: Basis,
  laycan: Laycan,
  'load-curve': LoadCurve,
  'benchmark-map': BenchmarkMap,
  'pricing-period': PricingPeriod,
  convergence: Convergence,
  arb: ArbFig,
  'products-arbs': ProductsArbs,
  'brent-complex': BrentComplex,
  'data-week': DataWeek,
  'pnl-explain': PnlExplain,
  'confirm-match': ConfirmMatch,
  sensitivity: Sensitivity,
  'nor-laytime': NorLaytime,
  'pipeline-batches': PipelineBatches,
  'gas-day': GasDay,
  'time-bar-chain': TimeBarChain,
};
