import { AlertTriangle, ExternalLink } from 'lucide-react'
import type { ActorGroup, Barrier } from '../../data/belgium'
import { Chip, Panel } from '../ui/primitives'
import { copy, tr, type Lang } from '../../i18n'

export function ActorGroupsGrid({ groups, lang }: { groups: ActorGroup[]; lang: Lang }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {groups.map((g) => (
        <Panel key={g.category}>
          <h4 className="font-display text-base font-700 text-white">{tr(lang, g.category)}</h4>
          <p className="mb-3 mt-1 text-xs text-slate-400">{tr(lang, g.description)}</p>
          <ul className="divide-y divide-white/5">
            {g.actors.map((a) => (
              <li key={a.name} className="flex items-center justify-between gap-3 py-2">
                <div className="min-w-0">
                  <div className="truncate text-sm font-600 text-slate-100">{a.name}</div>
                  <div className="truncate text-xs text-slate-500">{tr(lang, a.role)}</div>
                </div>
                <a
                  href={a.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-ext inline-flex shrink-0 items-center gap-1 text-xs"
                >
                  {copy(lang, 'Site', 'Site')} <ExternalLink size={12} />
                </a>
              </li>
            ))}
          </ul>
        </Panel>
      ))}
    </div>
  )
}

const severityTone: Record<Barrier['severity'], string> = {
  Élevée: 'red',
  Moyenne: 'amber',
  Variable: 'violet',
}

function severityLabel(lang: Lang, severity: Barrier['severity']) {
  if (severity === 'Élevée') return copy(lang, 'High', 'Hoog')
  if (severity === 'Moyenne') return copy(lang, 'Medium', 'Middel')
  return copy(lang, 'Variable', 'Variabel')
}

export function BarriersSection({ groups, lang }: { groups: { group: string; items: Barrier[] }[]; lang: Lang }) {
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.group}>
          <h4 className="mb-3 flex items-center gap-2 font-display text-base font-700 text-white">
            <AlertTriangle size={16} className="text-amberish-400" /> {tr(lang, g.group)}
          </h4>
          <div className="grid gap-4 md:grid-cols-3">
            {g.items.map((b) => (
              <Panel key={b.title} className="!p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h5 className="text-sm font-700 text-slate-100">{tr(lang, b.title)}</h5>
                  <Chip tone={severityTone[b.severity]}>{severityLabel(lang, b.severity)}</Chip>
                </div>
                <p className="text-xs leading-relaxed text-slate-400">{tr(lang, b.body)}</p>
              </Panel>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
