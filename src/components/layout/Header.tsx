import { TurbineLogo } from './Logo'
import type { LucideIcon } from 'lucide-react'
import { copy, type Lang } from '../../i18n'

export interface TabDef {
  id: string
  label: string
  short: string
  icon: LucideIcon
}

export function Header({
  tabs,
  active,
  onSelect,
  lang,
  onLangChange,
}: {
  tabs: TabDef[]
  active: string
  onSelect: (id: string) => void
  lang: Lang
  onLangChange: (lang: Lang) => void
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
        <TurbineLogo size={42} />
        <div className="mr-auto leading-tight">
          <div className="font-display text-lg font-700 tracking-tight text-white">
            Eolienizer
          </div>
          <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-breeze-400">
            THOT&nbsp;Labs · {copy(lang, 'Wind energy', 'Windenergie')}
          </div>
        </div>
        <span className="hidden rounded-full bg-leaf-500/10 px-3 py-1 text-xs font-medium text-leaf-400 ring-1 ring-leaf-500/20 sm:inline-flex">
          ● {copy(lang, 'Live data (demo)', 'Livegegevens (demo)')}
        </span>
        <div className="flex rounded-full border border-white/10 bg-ink-900/70 p-1 text-xs font-700">
          {(['en', 'nl'] as Lang[]).map((option) => (
            <button
              key={option}
              onClick={() => onLangChange(option)}
              className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                lang === option ? 'bg-breeze-500 text-ink-950' : 'text-slate-400 hover:text-white'
              }`}
              aria-pressed={lang === option}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Barre d'onglets */}
      <nav className="mx-auto max-w-7xl overflow-x-auto px-2 sm:px-4">
        <div className="flex min-w-max gap-1 pb-px">
          {tabs.map((t) => {
            const Icon = t.icon
            const isActive = t.id === active
            return (
              <button
                key={t.id}
                onClick={() => onSelect(t.id)}
                className={`group relative flex items-center gap-2 whitespace-nowrap px-3.5 py-3 text-sm font-medium transition-colors sm:px-4 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <Icon
                  size={17}
                  className={isActive ? 'text-breeze-300' : 'text-slate-500 group-hover:text-slate-300'}
                />
                <span className="hidden sm:inline">{t.label}</span>
                <span className="sm:hidden">{t.short}</span>
                {isActive && (
                  <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-breeze-400 to-leaf-400" />
                )}
              </button>
            )
          })}
        </div>
      </nav>
    </header>
  )
}
