import { EMBLEM_PATH } from '@/lib/brand';
export function Emblem({ size = 40, fill = '#90D913', className = '', style }: { size?: number | string; fill?: string; className?: string; style?: React.CSSProperties }) {
  return (<svg viewBox="0 0 112 112" width={size} height={size} className={className} style={style} aria-hidden><path d={EMBLEM_PATH} fill={fill} /></svg>);
}
export function EmblemOutline({ size = 200, stroke = '#90D913', width = 1.5, className = '', style }: { size?: number | string; stroke?: string; width?: number; className?: string; style?: React.CSSProperties }) {
  return (<svg viewBox="-4 -4 120 120" width={size} height={size} className={className} style={style} aria-hidden><path d={EMBLEM_PATH} fill="none" stroke={stroke} strokeWidth={width} vectorEffect="non-scaling-stroke" strokeLinejoin="round" /></svg>);
}
