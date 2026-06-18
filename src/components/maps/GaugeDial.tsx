import { heatColor } from './colorScale'

// Cadran circulaire affiché au survol d'un pays.
export function GaugeDial({
  ratio,
  value,
  unit,
  size = 92,
}: {
  ratio: number // 0..1
  value: string
  unit: string
  size?: number
}) {
  const r = 34
  const c = 2 * Math.PI * r
  const clamped = Math.max(0, Math.min(1, ratio))
  // arc de 270° (de -225° à +45°)
  const arc = 0.75
  const dash = c * arc
  const offset = dash * (1 - clamped)
  const color = heatColor(ratio)
  return (
    <svg width={size} height={size} viewBox="0 0 90 90">
      <g transform="rotate(135 45 45)">
        <circle cx="45" cy="45" r={r} fill="none" stroke="#1b2c3e" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`} />
        <circle cx="45" cy="45" r={r} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.4s ease' }} />
      </g>
      <text x="45" y="42" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="700"
        fontSize="15" fill="#fff">
        {value}
      </text>
      <text x="45" y="56" textAnchor="middle" fontSize="8" fill="#94a3b8">
        {unit}
      </text>
    </svg>
  )
}
