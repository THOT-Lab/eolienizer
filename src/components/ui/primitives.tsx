import type { ReactNode } from 'react'
import { copy, type Lang } from '../../i18n'

// ── Carte / panneau ──
export function Panel({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'article'
}) {
  return <Tag className={`panel p-5 sm:p-6 ${className}`}>{children}</Tag>
}

// ── Statistique mise en avant ──
export function Stat({
  value,
  label,
  sub,
  accent = 'text-breeze-300',
}: {
  value: ReactNode
  label: string
  sub?: string
  accent?: string
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-ink-900/60 px-4 py-3">
      <div className={`font-display text-2xl font-700 leading-none sm:text-3xl ${accent}`}>{value}</div>
      <div className="mt-1.5 text-xs font-medium uppercase tracking-wide text-slate-400">{label}</div>
      {sub && <div className="mt-0.5 text-[11px] text-slate-500">{sub}</div>}
    </div>
  )
}

// ── Chip / badge ──
const chipTones: Record<string, string> = {
  breeze: 'bg-breeze-500/15 text-breeze-200 ring-1 ring-breeze-500/25',
  leaf: 'bg-leaf-500/15 text-leaf-400 ring-1 ring-leaf-500/25',
  amber: 'bg-amberish-500/15 text-amberish-400 ring-1 ring-amberish-500/25',
  violet: 'bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/25',
  slate: 'bg-white/5 text-slate-300 ring-1 ring-white/10',
  red: 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/25',
}

export function Chip({
  children,
  tone = 'slate',
  className = '',
}: {
  children: ReactNode
  tone?: keyof typeof chipTones | string
  className?: string
}) {
  return <span className={`chip ${chipTones[tone] ?? chipTones.slate} ${className}`}>{children}</span>
}

// ── En-tête de section ──
export function SectionHeader({
  kicker,
  title,
  intro,
}: {
  kicker?: string
  title: string
  intro?: ReactNode
}) {
  return (
    <div className="mb-6 max-w-3xl">
      {kicker && <p className="kicker mb-2">{kicker}</p>}
      <h2 className="section-title">{title}</h2>
      {intro && <p className="mt-3 text-slate-400">{intro}</p>}
    </div>
  )
}

// ── Bandeau « données approximatives » ──
export function Disclaimer({ children }: { children?: ReactNode }) {
  return (
    <p className="mt-6 rounded-lg border border-amberish-500/20 bg-amberish-500/5 px-4 py-2.5 text-xs text-amberish-400/90">
      {children ?? (
        <>
          ⚠️ Chiffres <strong>approximatifs</strong> à vocation pédagogique (ordres de grandeur GWEC / IRENA /
          WindEurope, fin 2024 → projection 2025). À recalibrer avec des sources officielles avant toute décision.
        </>
      )}
    </p>
  )
}

export function LocalizedDisclaimer({ lang, children }: { lang: Lang; children?: ReactNode }) {
  return (
    <Disclaimer>
      {children ?? (
        <>
          ⚠️ {copy(lang, 'Figures are ', 'Cijfers zijn ')}
          <strong>{copy(lang, 'approximate', 'benaderend')}</strong>
          {copy(
            lang,
            ' and educational (GWEC / IRENA / WindEurope orders of magnitude, end 2024 → 2025 projection). Recalibrate with official sources before any decision.',
            ' en educatief (ordegroottes GWEC / IRENA / WindEurope, eind 2024 → projectie 2025). Herijk met officiele bronnen voor elke beslissing.',
          )}
        </>
      )}
    </Disclaimer>
  )
}
