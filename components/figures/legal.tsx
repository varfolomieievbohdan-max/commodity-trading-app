/* Figures for the legal section. Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';

function PrepayFlow() {
  return (
    <svg viewBox="0 0 300 126">
      <T x={150} y={12} fill={C}>A prepayment-backed offtake</T>
      <Box x={6} y={26} w={70} h={28} label="Banks" sub="lend" />
      <Box x={115} y={26} w={70} h={28} label="Trader" hi />
      <Box x={224} y={26} w={70} h={28} label="Producer" sub="mine or NOC" />
      <Box x={115} y={92} w={70} h={26} label="Buyers" />
      <Arrow x1={76} y1={40} x2={113} y2={40} />
      <Arrow x1={185} y1={33} x2={222} y2={33} />
      <T x={204} y={27} size={8} fill={B}>cash now</T>
      <Arrow x1={222} y1={48} x2={187} y2={48} color={C} />
      <T x={204} y={62} size={8} fill={C}>cargoes later</T>
      <Arrow x1={150} y1={54} x2={150} y2={90} />
      <T x={156} y={76} anchor="start" size={8}>sells cargoes</T>
      <Arrow x1={113} y1={104} x2={41} y2={56} color={D} dash />
      <T x={22} y={96} anchor="start" size={8}>sales repay</T>
      <T x={22} y={107} anchor="start" size={8}>the banks</T>
      <T x={260} y={100} size={8} fill={R}>Risk: no cargo,</T>
      <T x={260} y={111} size={8} fill={R}>no repayment</T>
    </svg>
  );
}

function MasterConfirm() {
  return (
    <svg viewBox="0 0 300 124">
      <Box x={40} y={8} w={220} h={34} label="Master agreement (signed once)" sub="credit, netting, default, payment, law" hi />
      <Arrow x1={80} y1={42} x2={50} y2={74} color={D} />
      <Arrow x1={150} y1={42} x2={150} y2={74} color={D} />
      <Arrow x1={220} y1={42} x2={250} y2={74} color={D} />
      <Box x={10} y={76} w={80} h={30} label="Confirm 1" sub="price, volume" />
      <Box x={110} y={76} w={80} h={30} label="Confirm 2" sub="price, volume" />
      <Box x={210} y={76} w={80} h={30} label="Confirm 3" sub="price, volume" />
      <T x={150} y={120} size={8}>Each trade adds a short confirmation; the master covers the rest</T>
    </svg>
  );
}

function LaytimeLine() {
  return (
    <svg viewBox="0 0 300 116">
      <T x={150} y={12} fill={C}>From NOR to hoses off (illustrative)</T>
      <line x1={14} y1={58} x2={50} y2={58} stroke={D} strokeWidth="4" />
      <line x1={50} y1={58} x2={210} y2={58} stroke={B} strokeWidth="4" />
      <line x1={210} y1={58} x2={286} y2={58} stroke={R} strokeWidth="4" />
      <line x1={14} y1={46} x2={14} y2={70} stroke={C} />
      <line x1={50} y1={46} x2={50} y2={70} stroke={C} />
      <line x1={210} y1={46} x2={210} y2={70} stroke={C} />
      <line x1={286} y1={46} x2={286} y2={70} stroke={C} />
      <T x={10} y={40} anchor="start" size={8} fill={C}>NOR</T>
      <T x={54} y={34} anchor="start" size={8} fill={C}>Laytime</T>
      <T x={54} y={43} anchor="start" size={8} fill={C}>starts</T>
      <T x={210} y={34} size={8} fill={C}>Laytime</T>
      <T x={210} y={43} size={8} fill={C}>used up</T>
      <T x={286} y={40} anchor="end" size={8} fill={C}>Hoses off</T>
      <T x={32} y={84} size={8}>6 h notice</T>
      <T x={130} y={84} size={8} fill={B}>36 h allowed laytime</T>
      <T x={248} y={84} size={8} fill={R}>demurrage</T>
      <T x={150} y={106} size={8}>The SOF gives the times; the timesheet deducts exceptions</T>
    </svg>
  );
}

function KycPipeline() {
  const steps = ['Documents', 'Owners', 'Screening', 'Rating', 'Approval'];
  return (
    <svg viewBox="0 0 300 112">
      <T x={150} y={12} fill={C}>Onboarding a new counterparty</T>
      {steps.map((s, i) => (
        <g key={s}>
          <Box x={4 + i * 59} y={28} w={53} h={28} label={String(i + 1)} sub={s} hi={i === 4} />
          {i < 4 && <Arrow x1={57 + i * 59} y1={42} x2={62 + i * 59} y2={42} />}
        </g>
      ))}
      <T x={150} y={76} size={8}>Screening: sanctions, PEPs, adverse media</T>
      <Curve pts={[[30, 90], [270, 90]]} color={D} dash />
      <T x={150} y={104} size={8} fill={B}>After approval: daily screening and periodic review</T>
    </svg>
  );
}

function FiftyRule() {
  return (
    <svg viewBox="0 0 300 126">
      <T x={150} y={12} fill={C}>OFAC 50% rule: owners add up</T>
      <Box x={20} y={22} w={100} h={28} label="Person A" sub="on SDN list" />
      <Box x={180} y={22} w={100} h={28} label="Person B" sub="on SDN list" />
      <Arrow x1={70} y1={50} x2={130} y2={72} color={R} />
      <Arrow x1={230} y1={50} x2={170} y2={72} color={R} />
      <T x={86} y={66} size={8} fill={R}>30%</T>
      <T x={214} y={66} size={8} fill={R}>25%</T>
      <Box x={100} y={74} w={100} h={22} label="Company X: 55%" hi />
      <T x={150} y={110} size={8} fill={R}>Blocked, even though not listed by name,</T>
      <T x={150} y={121} size={8} fill={R}>and so are companies it owns 50% or more</T>
    </svg>
  );
}

function AisGap() {
  return (
    <svg viewBox="0 0 300 124">
      <T x={150} y={12} fill={C}>What a dark transfer looks like</T>
      <Curve pts={[[10, 100], [50, 88], [90, 78]]} color={C} />
      <Curve pts={[[90, 78], [130, 64], [160, 58]]} color={R} dash />
      <T x={108} y={56} size={8} fill={R}>AIS off</T>
      <rect x={160} y={50} width={22} height={10} fill="none" stroke={C} />
      <rect x={160} y={62} width={22} height={10} fill="none" stroke={R} />
      <T x={196} y={60} anchor="start" size={8} fill={C}>STS at sea</T>
      <Curve pts={[[182, 66], [220, 82], [290, 96]]} color={C} />
      <T x={240} y={110} size={8}>reappears with</T>
      <T x={240} y={120} size={8}>new documents</T>
      <circle cx={70} cy={34} r={8} fill="none" stroke={M} strokeDasharray="2 2" />
      <T x={84} y={30} anchor="start" size={8}>spoofed position:</T>
      <T x={84} y={40} anchor="start" size={8}>ship "seen" elsewhere</T>
      <T x={14} y={116} anchor="start" size={8}>true track</T>
    </svg>
  );
}

function AgentFlow() {
  return (
    <svg viewBox="0 0 300 122">
      <T x={150} y={12} fill={C}>How most bribes in the cases moved</T>
      <Box x={6} y={28} w={76} h={28} label="Trader" hi />
      <Box x={112} y={28} w={76} h={28} label="Agent" sub="commission" />
      <Box x={218} y={28} w={76} h={28} label="Official" sub="NOC, ministry" />
      <Arrow x1={82} y1={42} x2={110} y2={42} />
      <Arrow x1={188} y1={42} x2={216} y2={42} color={R} dash />
      <T x={202} y={68} size={8} fill={R}>hidden share</T>
      <Arrow x1={256} y1={58} x2={256} y2={74} color={C} />
      <T x={256} y={86} size={8} fill={C}>cargoes, tenders</T>
      <T x={8} y={86} anchor="start" size={8} fill={R}>Red flags: high or odd commissions,</T>
      <T x={8} y={98} anchor="start" size={8} fill={R}>offshore accounts, links to officials,</T>
      <T x={8} y={110} anchor="start" size={8} fill={R}>vague services, pressure to skip checks</T>
    </svg>
  );
}

function InfoBarrier() {
  return (
    <svg viewBox="0 0 300 120">
      <T x={150} y={12} fill={C}>Information barrier</T>
      <Box x={8} y={26} w={110} h={34} label="Ops and assets" sub="outages, orders" />
      <Box x={182} y={26} w={110} h={34} label="Traders" hi />
      <line x1={150} y1={20} x2={150} y2={66} stroke={R} strokeWidth="3" />
      <T x={150} y={78} size={8} fill={R}>no inside information across</T>
      <Box x={95} y={88} w={110} h={26} label="Compliance" sub="monitors chats" />
      <Arrow x1={40} y1={62} x2={92} y2={98} color={D} dash />
      <Arrow x1={260} y1={62} x2={208} y2={98} color={D} dash />
    </svg>
  );
}

function OecdSteps() {
  const steps: [string, string][] = [
    ['1', 'Systems'],
    ['2', 'Find risks'],
    ['3', 'Respond'],
    ['4', 'Audit'],
    ['5', 'Report'],
  ];
  return (
    <svg viewBox="0 0 300 108">
      <T x={150} y={12} fill={C}>OECD five-step due diligence</T>
      {steps.map(([n, s], i) => (
        <g key={n}>
          <Box x={4 + i * 59} y={30} w={53} h={30} label={n} sub={s} hi={i === 1} />
          {i < 4 && <Arrow x1={57 + i * 59} y1={45} x2={62 + i * 59} y2={45} />}
        </g>
      ))}
      <T x={150} y={82} size={8}>Step 2 asks: where was it mined, by whom, and who profits?</T>
      <T x={150} y={98} size={8} fill={B}>LME brands must show an OECD-aligned process</T>
    </svg>
  );
}

function MetalTimeline() {
  const ev: [number, string, string, boolean][] = [
    [40, 'Mar 2023', 'US 200% tariff', true],
    [95, 'Apr 2024', 'US, UK ban; LME', false],
    [150, 'Feb 2025', 'EU Al ban by 2026', true],
    [205, 'Jun 2025', 'US 232 at 50%', false],
    [255, 'Dec 2027', 'EU forced labour', true],
  ];
  return (
    <svg viewBox="0 0 300 116">
      <T x={150} y={12} fill={C}>Metal origin rules keep stacking</T>
      <line x1={10} y1={62} x2={290} y2={62} stroke={D} strokeWidth="1.4" />
      {ev.map(([x, d, l, up]) => (
        <g key={d}>
          <circle cx={x} cy={62} r={3} fill={x === 95 ? R : B} />
          <T x={x} y={up ? 36 : 82} size={8} fill={C}>{d}</T>
          <T x={x} y={up ? 47 : 93} size={8}>{l}</T>
        </g>
      ))}
      <T x={150} y={110} size={8} fill={B}>Each depends on origin and production date</T>
    </svg>
  );
}

export const FIGURES_LEGAL: Record<string, () => React.ReactElement> = {
  'legal-prepay-flow': PrepayFlow,
  'legal-master-confirm': MasterConfirm,
  'legal-laytime-line': LaytimeLine,
  'legal-kyc-pipeline': KycPipeline,
  'legal-fifty-rule': FiftyRule,
  'legal-ais-gap': AisGap,
  'legal-agent-flow': AgentFlow,
  'legal-info-barrier': InfoBarrier,
  'legal-oecd-steps': OecdSteps,
  'legal-metal-timeline': MetalTimeline,
};
