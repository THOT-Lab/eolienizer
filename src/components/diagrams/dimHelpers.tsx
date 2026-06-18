// Helpers de cotation (flèches de dimension) pour les schémas d'éoliennes.
import type { ReactNode } from 'react'

export const DIM = '#67e8f9'
export const DIM_TXT = '#a5f3fc'

export function ArrowDefs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={`${id}-s`} markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0 0 L8 4.5 L0 9 z" fill={DIM} />
      </marker>
      <marker id={`${id}-e`} markerWidth="9" markerHeight="9" refX="1" refY="4.5" orient="auto">
        <path d="M8 0 L0 4.5 L8 9 z" fill={DIM} />
      </marker>
      <linearGradient id={`${id}-tower`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="45%" stopColor="#e2e8f0" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0e7490" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#0b1118" stopOpacity="0.9" />
      </linearGradient>
    </defs>
  )
}

// Cote verticale (double flèche) + label pivoté.
export function DimV({
  id,
  x,
  y1,
  y2,
  label,
}: {
  id: string
  x: number
  y1: number
  y2: number
  label: string
}) {
  const mid = (y1 + y2) / 2
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={DIM} strokeWidth="1.2"
        markerStart={`url(#${id}-e)`} markerEnd={`url(#${id}-s)`} />
      <text x={x - 6} y={mid} fill={DIM_TXT} fontSize="11" fontWeight="600" textAnchor="middle"
        transform={`rotate(-90 ${x - 6} ${mid})`}>
        {label}
      </text>
    </g>
  )
}

// Cote horizontale.
export function DimH({
  id,
  y,
  x1,
  x2,
  label,
}: {
  id: string
  y: number
  x1: number
  x2: number
  label: string
}) {
  const mid = (x1 + x2) / 2
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={DIM} strokeWidth="1.2"
        markerStart={`url(#${id}-e)`} markerEnd={`url(#${id}-s)`} />
      <text x={mid} y={y - 6} fill={DIM_TXT} fontSize="11" fontWeight="600" textAnchor="middle">
        {label}
      </text>
    </g>
  )
}

// Trait d'attache fin (extension line).
export function Ext({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={DIM} strokeWidth="0.6" strokeDasharray="3 3" opacity="0.7" />
}

// Étiquette avec ligne de rappel (leader) vers un composant.
export function Lead({
  x,
  y,
  tx,
  ty,
  children,
  anchor = 'start',
}: {
  x: number
  y: number
  tx: number
  ty: number
  children: ReactNode
  anchor?: 'start' | 'end' | 'middle'
}) {
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke="#94a3b8" strokeWidth="0.8" />
      <circle cx={x} cy={y} r="2" fill="#94a3b8" />
      <text x={tx + (anchor === 'end' ? -4 : 4)} y={ty + 3} fill="#cbd5e1" fontSize="10.5" textAnchor={anchor}>
        {children}
      </text>
    </g>
  )
}
