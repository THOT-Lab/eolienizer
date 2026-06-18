// Vignette « image » générée pour un constructeur (logos non embarqués → glyphe + initiales).

function initials(name: string): string {
  const cleaned = name.replace(/[^A-Za-zÀ-ÿ ]/g, ' ').trim()
  const parts = cleaned.split(/\s+/).filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export function ManufacturerThumb({
  name,
  color,
  size = 56,
}: {
  name: string
  color: string
  size?: number
}) {
  const id = `g-${name.replace(/\W/g, '')}`
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className="shrink-0 rounded-xl shadow-card">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0b1118" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect width="56" height="56" rx="13" fill={`url(#${id})`} />
      <rect width="56" height="56" rx="13" fill="none" stroke="rgba(255,255,255,0.12)" />
      {/* glyphe éolienne discret */}
      <g transform="translate(42 14)" opacity="0.35" stroke="#fff" strokeWidth="1.4" fill="#fff">
        <line x1="0" y1="0" x2="0" y2="9" strokeWidth="1.2" />
        <path d="M0 0 L1 -7 Q0 -8.5 -1 -7 Z" />
        <path d="M0 0 L6.5 3 Q7.5 4.5 6 5.5 Z" />
        <path d="M0 0 L-6.5 3 Q-7.5 4.5 -6 5.5 Z" />
        <circle cx="0" cy="0" r="1.3" stroke="none" />
      </g>
      <text
        x="28"
        y="36"
        textAnchor="middle"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="20"
        fill="#fff"
      >
        {initials(name)}
      </text>
    </svg>
  )
}
