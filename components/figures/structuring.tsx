/* Figures for the structuring section (Junior Trader). Use the shared kit; each figure is a 300-wide SVG. */
import { Arrow, B, Box, C, Curve, D, M, R, T } from './kit';

void Arrow; void B; void Box; void C; void Curve; void D; void M; void R; void T;

function FormulaParts() {
  return (
    <svg viewBox="0 0 300 112">
      <T x={150} y={12} fill={C}>Price = benchmark average + differential</T>
      <Box x={10} y={22} w={110} h={32} label="Benchmark" sub="e.g. Dated Brent" />
      <T x={150} y={43} fill={C} size={12}>+</T>
      <Box x={180} y={22} w={110} h={32} label="Differential" sub="fixed at the deal" hi />
      <Box x={10} y={76} w={110} h={30} label="Pricing period" sub="which quotes, how many" />
      <Box x={180} y={76} w={110} h={30} label="Pricing event" sub="B/L, NOR or month" />
      <Arrow x1={65} y1={75} x2={65} y2={57} />
      <T x={72} y={69} anchor="start" size={8}>averages</T>
      <Arrow x1={178} y1={94} x2={123} y2={94} />
      <T x={150} y={88} size={8}>anchors</T>
    </svg>
  );
}

function PrepayFlow() {
  return (
    <svg viewBox="0 0 300 130">
      <Box x={10} y={20} w={70} h={30} label="Banks" sub="syndicate" />
      <Box x={115} y={20} w={70} h={30} label="Trader" sub="offtaker" hi />
      <Box x={220} y={20} w={70} h={30} label="Producer" sub="mine or NOC" />
      <Arrow x1={82} y1={35} x2={113} y2={35} />
      <T x={97} y={28} size={8}>loan</T>
      <Arrow x1={187} y1={35} x2={218} y2={35} />
      <T x={202} y={28} size={8}>cash</T>
      <Box x={220} y={86} w={70} h={28} label="Cargoes" sub="over years" />
      <Arrow x1={255} y1={52} x2={255} y2={84} />
      <T x={262} y={71} anchor="start" size={8}>oil</T>
      <Box x={115} y={86} w={70} h={28} label="Collection" sub="account" />
      <Arrow x1={218} y1={100} x2={187} y2={100} />
      <T x={202} y={95} size={8}>sales</T>
      <Arrow x1={113} y1={96} x2={50} y2={52} />
      <T x={52} y={100} size={8}>repays loan</T>
      <Arrow x1={180} y1={84} x2={222} y2={52} dash />
      <T x={196} y={66} anchor="end" size={8}>surplus</T>
      <T x={150} y={126} size={8} fill={C}>Cargo sales repay the loan first</T>
    </svg>
  );
}

function TollFlow() {
  return (
    <svg viewBox="0 0 300 112">
      <Box x={8} y={22} w={70} h={34} label="Crude" sub="trader buys" />
      <Box x={108} y={16} w={84} h={46} label="Refinery" sub="paid a toll fee" />
      <Box x={222} y={22} w={70} h={34} label="Products" sub="trader sells" />
      <Arrow x1={80} y1={39} x2={106} y2={39} />
      <Arrow x1={194} y1={39} x2={220} y2={39} />
      <line x1={10} y1={80} x2={290} y2={80} stroke={B} strokeWidth="2" />
      <line x1={10} y1={74} x2={10} y2={86} stroke={B} strokeWidth="2" />
      <line x1={290} y1={74} x2={290} y2={86} stroke={B} strokeWidth="2" />
      <T x={150} y={96} size={9} fill={B}>Trader holds title from crude to products</T>
      <T x={150} y={108} size={8} fill={R}>Risk: commingled stock if the plant owner fails</T>
    </svg>
  );
}

function StorageCurve() {
  return (
    <svg viewBox="0 0 300 120">
      <line x1={20} y1={16} x2={20} y2={100} stroke={D} />
      <line x1={20} y1={100} x2={290} y2={100} stroke={D} />
      <T x={24} y={14} anchor="start" size={8}>price</T>
      <Curve pts={[[25, 80], [90, 66], [160, 52], [230, 42], [285, 36]]} color={B} />
      <Curve pts={[[25, 40], [90, 52], [160, 62], [230, 70], [285, 74]]} color={C} dash />
      <T x={285} y={29} anchor="end" size={8} fill={B}>contango: fill the tanks</T>
      <T x={285} y={90} anchor="end" size={8} fill={C}>backwardation: sell or sublet</T>
      <T x={155} y={114} size={8}>delivery month</T>
    </svg>
  );
}

function ExposureNet() {
  return (
    <svg viewBox="0 0 300 124">
      <line x1={20} y1={70} x2={290} y2={70} stroke={D} />
      <T x={24} y={66} anchor="start" size={8}>0</T>
      <rect x={50} y={20} width={44} height={50} fill="none" stroke={C} strokeWidth="1.2" />
      <T x={72} y={14} size={8} fill={C}>Offtake +1.0</T>
      <rect x={128} y={70} width={44} height={30} fill="none" stroke={C} strokeWidth="1.2" />
      <T x={150} y={112} size={8} fill={C}>Term sale −0.6</T>
      <rect x={206} y={50} width={44} height={20} fill="#1C1A12" stroke={B} strokeWidth="1.2" />
      <T x={228} y={44} size={8} fill={B}>Net +0.4</T>
      <T x={228} y={86} size={8} fill={B}>hedge this</T>
      <T x={72} y={86} size={8}>mb a month</T>
    </svg>
  );
}

function DealGates() {
  return (
    <svg viewBox="0 0 300 104">
      <T x={150} y={12} fill={C}>Idea to signature</T>
      <Box x={4} y={24} w={52} h={34} label="Idea" sub="deal sheet" hi />
      <Box x={64} y={24} w={52} h={34} label="KYC" sub="compliance" />
      <Box x={124} y={24} w={52} h={34} label="Credit" sub="limits" />
      <Box x={184} y={24} w={52} h={34} label="Risk" sub="committee" />
      <Box x={244} y={24} w={52} h={34} label="Sign" sub="contract" hi />
      <Arrow x1={57} y1={41} x2={63} y2={41} />
      <Arrow x1={117} y1={41} x2={123} y2={41} />
      <Arrow x1={177} y1={41} x2={183} y2={41} />
      <Arrow x1={237} y1={41} x2={243} y2={41} />
      <Arrow x1={90} y1={60} x2={90} y2={78} color={R} />
      <Arrow x1={150} y1={60} x2={150} y2={78} color={R} />
      <Arrow x1={210} y1={60} x2={210} y2={78} color={R} />
      <T x={150} y={94} size={9} fill={R}>Any gate can kill the deal</T>
    </svg>
  );
}

export const FIGURES_STRUCTURING: Record<string, () => React.ReactElement> = {
  'structuring-formula-parts': FormulaParts,
  'structuring-prepay-flow': PrepayFlow,
  'structuring-toll-flow': TollFlow,
  'structuring-storage-curve': StorageCurve,
  'structuring-exposure-net': ExposureNet,
  'structuring-deal-gates': DealGates,
};
