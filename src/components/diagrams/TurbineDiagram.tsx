import { ArrowDefs, DimH, DimV, Ext, Lead } from './dimHelpers'
import type { TurbineType } from '../../data/turbines'
import { copy, type Lang } from '../../i18n'

// Génère un chemin de pale effilée depuis un moyeu.
function blade(cx: number, cy: number, angleDeg: number, L: number, w: number): string {
  const a = (angleDeg * Math.PI) / 180
  const dx = Math.cos(a)
  const dy = Math.sin(a)
  const px = -dy
  const py = dx
  const tipx = cx + L * dx
  const tipy = cy + L * dy
  const r1x = cx + (w / 2) * px
  const r1y = cy + (w / 2) * py
  const r2x = cx - (w / 2) * px
  const r2y = cy - (w / 2) * py
  const c1x = cx + L * 0.62 * dx + w * 0.38 * px
  const c1y = cy + L * 0.62 * dy + w * 0.38 * py
  const c2x = cx + L * 0.62 * dx - w * 0.38 * px
  const c2y = cy + L * 0.62 * dy - w * 0.38 * py
  return `M ${r1x} ${r1y} Q ${c1x} ${c1y} ${tipx} ${tipy} Q ${c2x} ${c2y} ${r2x} ${r2y} Z`
}

function WindArrows({ x, ys, lang }: { x: number; ys: number[]; lang: Lang }) {
  return (
    <g stroke="#38bdf8" strokeWidth="1.4" opacity="0.7">
      {ys.map((y, i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x + 34} y2={y} />
          <path d={`M ${x + 34} ${y} l -7 -4 m 7 4 l -7 4`} fill="none" />
        </g>
      ))}
      <text x={x} y={ys[0] - 12} fill="#7dd3fc" fontSize="11" fontWeight="600">
        {copy(lang, 'Wind', 'Wind')}
      </text>
      <text x={x} y={ys[ys.length - 1] + 22} fill="#7dd3fc" fontSize="10" fontStyle="italic">
        P ∝ v³
      </text>
    </g>
  )
}

function Ground({ y, x1, x2, label }: { y: number; x1: number; x2: number; label?: string }) {
  const ticks = []
  for (let x = x1; x < x2; x += 10) ticks.push(x)
  return (
    <g stroke="#475569">
      <line x1={x1} y1={y} x2={x2} y2={y} strokeWidth="1.6" />
      {ticks.map((x, i) => (
        <line key={i} x1={x} y1={y} x2={x - 7} y2={y + 8} strokeWidth="0.7" opacity="0.6" />
      ))}
      {label && (
        <text x={x1 + 4} y={y + 22} fill="#64748b" fontSize="10" stroke="none">
          {label}
        </text>
      )}
    </g>
  )
}

// ── HAWT (terrestre / offshore / flottant / petit) ──
function HAWT({ uid, variant, accent, lang }: { uid: string; variant: 'onshore' | 'offshore' | 'floating' | 'small'; accent: string; lang: Lang }) {
  const cx = 210
  const cy = 165
  const R = 130
  const small = variant === 'small'
  const L = small ? 70 : R
  const w = small ? 12 : 22
  const groundY = 470
  const seaY = variant === 'floating' ? 372 : 402

  const blades = [-90, 30, 150].map((ang) => blade(cx, cy, ang, L, w))
  const topTip = cy - L

  return (
    <svg viewBox="0 0 460 520" className="h-full w-full">
      <ArrowDefs id={uid} />

      {/* Milieu : sol ou mer */}
      {variant === 'onshore' && <Ground y={groundY} x1={40} x2={350} label={copy(lang, 'Ground', 'Grond')} />}
      {variant === 'small' && <Ground y={groundY} x1={40} x2={350} label={copy(lang, 'Ground', 'Grond')} />}

      {(variant === 'offshore' || variant === 'floating') && (
        <g>
          <rect x="0" y={seaY} width="460" height={520 - seaY} fill={`url(#${uid}-sea)`} />
          <path
            d={`M0 ${seaY} q 20 -6 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1.2"
            opacity="0.7"
          />
          <text x="8" y={seaY - 6} fill="#67e8f9" fontSize="10">
            {copy(lang, 'Sea level', 'Zeespiegel')}
          </text>
        </g>
      )}

      {/* Fondation offshore posée (monopieu) */}
      {variant === 'offshore' && (
        <g>
          <Ground y={500} x1={40} x2={350} label={copy(lang, 'Seabed', 'Zeebodem')} />
          <rect x={cx - 9} y={groundY - 6} width="18" height={500 - groundY + 6} fill="#334155" />
          <rect x={cx - 9} y={500} width="18" height="16" fill="#334155" opacity="0.4" strokeDasharray="3 3" stroke="#475569" />
          <DimV id={uid} x={70} y1={seaY} y2={500} label={copy(lang, 'Depth < 60 m', 'Diepte < 60 m')} />
          <Ext x1={cx - 9} y1={seaY} x2={70} y2={seaY} />
          <Ext x1={cx - 9} y1={500} x2={70} y2={500} />
        </g>
      )}

      {/* Flotteur + ancrage */}
      {variant === 'floating' && (
        <g>
          {/* flotteur semi-submersible */}
          <path d={`M ${cx - 42} ${seaY - 10} h 84 l -10 40 h -64 z`} fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
          <rect x={cx - 14} y={seaY - 26} width="28" height="20" fill="#334155" />
          {/* lignes d'ancrage caténaires */}
          {[-1, 1].map((s, i) => (
            <path
              key={i}
              d={`M ${cx + s * 36} ${seaY + 24} Q ${cx + s * 120} 500 ${cx + s * 150} 505`}
              fill="none"
              stroke="#64748b"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
          ))}
          {[-1, 1].map((s, i) => (
            <path key={`a${i}`} d={`M ${cx + s * 150} 505 l -5 -8 m 5 8 l 5 -8`} stroke="#94a3b8" strokeWidth="1.4" fill="none" />
          ))}
          <Lead x={cx + 30} y={seaY + 30} tx={cx + 90} ty={470} anchor="start">
            {copy(lang, 'Mooring lines', 'Ankerlijnen')}
          </Lead>
          <Lead x={cx} y={seaY + 10} tx={70} ty={seaY + 30} anchor="end">
            {copy(lang, 'Floater', 'Drijver')}
          </Lead>
          <text x="8" y="512" fill="#64748b" fontSize="10">
            {copy(lang, 'Deep water > 60 m', 'Diep water > 60 m')}
          </text>
        </g>
      )}

      {/* Mât */}
      <polygon
        points={`${cx - (small ? 5 : 9)},${variant === 'offshore' ? groundY : variant === 'floating' ? seaY - 26 : groundY} ${cx + (small ? 5 : 9)},${variant === 'offshore' ? groundY : variant === 'floating' ? seaY - 26 : groundY} ${cx + 3},${cy + 6} ${cx - 3},${cy + 6}`}
        fill={small ? '#64748b' : `url(#${uid}-tower)`}
        stroke="#1e293b"
        strokeWidth="0.6"
      />

      {/* Nacelle */}
      <rect x={cx - 14} y={cy - 9} width="30" height="18" rx="4" fill="#cbd5e1" stroke="#475569" />
      {/* Rotor : surface balayée + pales */}
      <circle cx={cx} cy={cy} r={L} fill="none" stroke={accent} strokeWidth="0.8" strokeDasharray="4 4" opacity="0.5" />
      <g fill={accent} stroke="#0b1118" strokeWidth="0.6">
        {blades.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={small ? 3 : 5} fill="#0b1118" stroke={accent} strokeWidth="1.5" />

      {/* Petit éolien : gouvernail + maison d'échelle */}
      {small && (
        <g>
          <path d={`M ${cx + 14} ${cy} l 26 -10 v 20 z`} fill="#94a3b8" stroke="#475569" />
          <Lead x={cx + 30} y={cy} tx={cx + 70} ty={cy - 18} anchor="start">
            {copy(lang, 'Tail vane (passive yaw)', 'Staartvin (passieve orientatie)')}
          </Lead>
          {/* maison échelle */}
          <g transform="translate(300 430)">
            <rect x="0" y="14" width="40" height="26" fill="#1e293b" stroke="#475569" />
            <path d="M -4 14 L 20 0 L 44 14 z" fill="#334155" stroke="#475569" />
            <text x="20" y="54" fill="#64748b" fontSize="9" textAnchor="middle">
              {copy(lang, 'house (scale)', 'huis (schaal)')}
            </text>
          </g>
        </g>
      )}

      {/* ── Cotation ── */}
      {/* Diamètre rotor */}
      <Ext x1={cx - L} y1={cy} x2={cx - L} y2={topTip - 16} />
      <Ext x1={cx + L} y1={cy} x2={cx + L} y2={topTip - 16} />
      <DimH id={uid} y={topTip - 16} x1={cx - L} x2={cx + L} label={small ? 'Rotor Ø 1–10 m' : 'Rotor Ø 120–175 m'} />

      {/* Longueur de pale */}
      <DimV id={uid} x={cx - 26} y1={cy} y2={topTip} label={small ? copy(lang, 'Blade', 'Blad') : copy(lang, 'Blade 60–90 m', 'Blad 60–90 m')} />
      <Ext x1={cx} y1={topTip} x2={cx - 26} y2={topTip} />

      {/* Hauteur de moyeu */}
      {(() => {
        const baseY = variant === 'offshore' ? seaY : variant === 'floating' ? seaY : groundY
        return (
          <g>
            <DimV id={uid} x={362} y1={baseY} y2={cy} label={small ? copy(lang, 'Tower 6–24 m', 'Mast 6–24 m') : copy(lang, 'Hub 90–160 m', 'Naaf 90–160 m')} />
            <Ext x1={cx + 16} y1={cy} x2={362} y2={cy} />
            <Ext x1={250} y1={baseY} x2={362} y2={baseY} />
          </g>
        )
      })()}

      {/* Hauteur totale */}
      {!small && (() => {
        const baseY = variant === 'offshore' ? seaY : variant === 'floating' ? seaY : groundY
        return (
          <g>
            <DimV id={uid} x={406} y1={baseY} y2={topTip} label={copy(lang, 'Total height 150–290 m', 'Totale hoogte 150–290 m')} />
            <Ext x1={cx} y1={topTip} x2={406} y2={topTip} />
            <Ext x1={362} y1={baseY} x2={406} y2={baseY} />
          </g>
        )
      })()}

      {/* Vent */}
      <WindArrows x={36} ys={[cy - 40, cy, cy + 40]} lang={lang} />

      {/* Légende composants */}
      <Lead x={cx + 16} y={cy} tx={small ? 360 : 366} ty={cy - 70} anchor="start">
        {copy(lang, 'Nacelle + generator', 'Nacelle + generator')}
      </Lead>
    </svg>
  )
}

// ── Darrieus (VAWT axe vertical, portance) ──
function Darrieus({ uid, accent, lang }: { uid: string; accent: string; lang: Lang }) {
  const cx = 180
  const top = 90
  const bot = 430
  const midY = (top + bot) / 2
  const halfW = 95
  return (
    <svg viewBox="0 0 380 520" className="h-full w-full">
      <ArrowDefs id={uid} />
      <Ground y={bot + 30} x1={40} x2={300} label={copy(lang, 'Ground', 'Grond')} />
      {/* arbre vertical */}
      <line x1={cx} y1={top} x2={cx} y2={bot + 30} stroke="#94a3b8" strokeWidth="4" />
      {/* pales troposkein */}
      {[-1, 1].map((s, i) => (
        <path
          key={i}
          d={`M ${cx} ${top} Q ${cx + s * halfW} ${midY} ${cx} ${bot}`}
          fill="none"
          stroke={accent}
          strokeWidth="7"
          strokeLinecap="round"
        />
      ))}
      {/* bras de liaison */}
      <line x1={cx} y1={midY} x2={cx + halfW} y2={midY} stroke="#64748b" strokeWidth="2" />
      <line x1={cx} y1={midY} x2={cx - halfW} y2={midY} stroke="#64748b" strokeWidth="2" />
      {/* rotation */}
      <path d={`M ${cx + 40} ${top - 12} a 40 14 0 1 1 -80 0`} fill="none" stroke="#38bdf8" strokeWidth="1.4" markerEnd={`url(#${uid}-s)`} opacity="0.8" />
      <text x={cx} y={top - 22} fill="#7dd3fc" fontSize="10" textAnchor="middle">{copy(lang, 'rotation', 'rotatie')}</text>
      {/* génératrice au sol */}
      <rect x={cx - 22} y={bot + 4} width="44" height="22" rx="4" fill="#cbd5e1" stroke="#475569" />
      <Lead x={cx + 22} y={bot + 15} tx={300} ty={bot + 15} anchor="start">{copy(lang, 'Generator at ground level', 'Generator op grondniveau')}</Lead>
      {/* vent (omnidirectionnel) */}
      <WindArrows x={36} ys={[midY - 30, midY, midY + 30]} lang={lang} />
      {/* cotation */}
      <DimV id={uid} x={cx + halfW + 34} y1={top} y2={bot} label={copy(lang, 'Height 3–60 m', 'Hoogte 3–60 m')} />
      <Ext x1={cx} y1={top} x2={cx + halfW + 34} y2={top} />
      <Ext x1={cx} y1={bot} x2={cx + halfW + 34} y2={bot} />
      <DimH id={uid} y={midY + 60} x1={cx - halfW} x2={cx + halfW} label="Ø 2–30 m" />
      <Ext x1={cx - halfW} y1={midY} x2={cx - halfW} y2={midY + 60} />
      <Ext x1={cx + halfW} y1={midY} x2={cx + halfW} y2={midY + 60} />
    </svg>
  )
}

// ── Savonius (VAWT axe vertical, traînée) ──
function Savonius({ uid, accent, lang }: { uid: string; accent: string; lang: Lang }) {
  const cx = 170
  const top = 110
  const bot = 410
  return (
    <svg viewBox="0 0 380 520" className="h-full w-full">
      <ArrowDefs id={uid} />
      <Ground y={bot + 24} x1={40} x2={300} label={copy(lang, 'Ground', 'Grond')} />
      <line x1={cx} y1={top} x2={cx} y2={bot + 24} stroke="#94a3b8" strokeWidth="4" />
      {/* corps en demi-cylindres (vue de face) */}
      {[0, 1, 2].map((k) => {
        const y = top + 20 + k * 100
        return (
          <g key={k}>
            <path d={`M ${cx - 34} ${y} a 34 14 0 0 0 68 0`} fill={accent} opacity="0.85" stroke="#0b1118" strokeWidth="0.6" />
            <path d={`M ${cx - 34} ${y} a 34 14 0 0 1 68 0`} fill="#0f766e" opacity="0.6" stroke="#0b1118" strokeWidth="0.6" />
          </g>
        )
      })}
      <rect x={cx - 34} y={top + 20} width="68" height="286" rx="6" fill={accent} opacity="0.18" stroke={accent} strokeWidth="1" />

      {/* vue de dessus (encart) : profil en S */}
      <g transform="translate(290 150)">
        <circle cx="0" cy="0" r="46" fill="#0f1722" stroke="#334155" />
        <path d="M 0 0 a 23 23 0 0 1 0 -46 a 23 23 0 0 0 0 46" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />
        <path d="M 0 0 a 23 23 0 0 0 0 46 a 23 23 0 0 1 0 -46" fill="none" stroke="#0f766e" strokeWidth="6" strokeLinecap="round" />
        {/* vent qui pousse */}
        <line x1="-70" y1="-10" x2="-30" y2="-10" stroke="#38bdf8" strokeWidth="1.4" markerEnd={`url(#${uid}-s)`} />
        <path d="M 36 8 a 30 30 0 0 1 -10 22" fill="none" stroke="#38bdf8" strokeWidth="1.4" markerEnd={`url(#${uid}-s)`} />
        <text x="0" y="70" fill="#94a3b8" fontSize="10" textAnchor="middle">{copy(lang, 'S profile (top view)', 'S-profiel (bovenaanzicht)')}</text>
      </g>

      <WindArrows x={36} ys={[230, 260, 290]} lang={lang} />
      <DimV id={uid} x={cx + 70} y1={top + 20} y2={bot} label={copy(lang, 'Height 1–8 m', 'Hoogte 1–8 m')} />
      <Ext x1={cx + 34} y1={top + 20} x2={cx + 70} y2={top + 20} />
      <Ext x1={cx + 34} y1={bot} x2={cx + 70} y2={bot} />
      <DimH id={uid} y={bot + 4} x1={cx - 34} x2={cx + 34} label="Ø 0,5–3 m" />
      <Lead x={cx} y={top + 60} tx={70} ty={top + 30} anchor="end">{copy(lang, 'High torque; starts in weak wind', 'Hoog koppel; start bij zwakke wind')}</Lead>
    </svg>
  )
}

export function TurbineDiagram({ type, lang }: { type: TurbineType; lang: Lang }) {
  const uid = `dg-${type.id}`
  switch (type.diagram) {
    case 'darrieus':
      return <Darrieus uid={uid} accent={type.accent} lang={lang} />
    case 'savonius':
      return <Savonius uid={uid} accent={type.accent} lang={lang} />
    case 'hawt-offshore':
      return <HAWT uid={uid} variant="offshore" accent={type.accent} lang={lang} />
    case 'floating':
      return <HAWT uid={uid} variant="floating" accent={type.accent} lang={lang} />
    case 'small':
      return <HAWT uid={uid} variant="small" accent={type.accent} lang={lang} />
    default:
      return <HAWT uid={uid} variant="onshore" accent={type.accent} lang={lang} />
  }
}
