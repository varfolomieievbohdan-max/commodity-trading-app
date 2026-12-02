/* Shared drawing kit for the real-world card figures. Brass for the trader, cream for things, dim for structure, red for risk. */

export const B = '#C9A961';
export const C = '#F2EBDD';
export const D = '#6E675A';
export const M = '#A79F8F';
export const R = '#B8432F';

export const T = ({ x, y, children, anchor = 'middle', fill = M, size = 9, weight = 400 }: { x: number; y: number; children: React.ReactNode; anchor?: 'start' | 'middle' | 'end'; fill?: string; size?: number; weight?: number }) => (
  <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize={size * 1.12} fontWeight={weight} fontFamily="var(--font-sans), sans-serif">
    {children}
  </text>
);

export const Arrow = ({ x1, y1, x2, y2, color = B, dash }: { x1: number; y1: number; x2: number; y2: number; color?: string; dash?: boolean }) => {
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

export const Box = ({ x, y, w, h, label, sub, hi }: { x: number; y: number; w: number; h: number; label: string; sub?: string; hi?: boolean }) => (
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

export const Curve = ({ pts, color, dash }: { pts: [number, number][]; color: string; dash?: boolean }) => (
  <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth="1.6" strokeDasharray={dash ? '4 3' : undefined} />
);

