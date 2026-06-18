export function TurbineLogo({ size = 40, spinning = true }: { size?: number; spinning?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
      <rect width="64" height="64" rx="15" fill="#0f1722" stroke="rgba(34,211,238,0.25)" />
      {/* mât */}
      <line x1="32" y1="30" x2="32" y2="52" stroke="#67e8f9" strokeWidth="2.4" strokeLinecap="round" />
      {/* rotor — rotation autour du moyeu (32,30) via transform-box: view-box */}
      <g
        className={spinning ? 'animate-spinblade' : ''}
        style={{ transformBox: 'view-box', transformOrigin: '32px 30px' }}
        fill="#22d3ee"
      >
        <path d="M32 30 L34.4 13 Q32 10 29.6 13 Z" />
        <path d="M32 30 L48 38.5 Q50.5 41.5 47 43.5 Z" />
        <path d="M32 30 L16 38.5 Q13.5 41.5 17 43.5 Z" />
      </g>
      <circle cx="32" cy="30" r="3" fill="#ecfeff" />
    </svg>
  )
}
