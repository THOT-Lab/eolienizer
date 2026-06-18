import { useMemo, useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Check, Globe, Search } from 'lucide-react'
import { SegmentedToggle } from '../components/ui/SegmentedToggle'
import { Panel, SectionHeader, LocalizedDisclaimer } from '../components/ui/primitives'
import {
  COUNTRIES,
  GLOBAL_START_YEAR,
  END_YEAR,
  WORLD_HISTORY,
  fmtMW,
  fmtNumber,
} from '../data/windData'
import type { HistoryPoint } from '../data/types'
import { copy, tr, type Lang } from '../i18n'

type Metric = 'mw' | 'units'

const PALETTE = [
  '#22d3ee', '#4ade80', '#f59e0b', '#a78bfa', '#f472b6', '#38bdf8', '#facc15',
  '#fb7185', '#34d399', '#c084fc', '#fbbf24', '#2dd4bf', '#60a5fa', '#f87171',
]
const WORLD_COLOR = '#e2e8f0'

interface Entity {
  id: string
  name: string
  history: HistoryPoint[]
  startYear: number
}

const WORLD_ENTITY: Entity = {
  id: 'world',
  name: 'Monde',
  history: WORLD_HISTORY,
  startYear: GLOBAL_START_YEAR,
}

const ENTITIES: Entity[] = [
  WORLD_ENTITY,
  ...COUNTRIES.map((c) => ({ id: c.iso, name: c.name, history: c.history, startYear: c.startYear })),
]
const ENTITY_BY_ID = Object.fromEntries(ENTITIES.map((e) => [e.id, e]))

const YEARS: number[] = []
for (let y = GLOBAL_START_YEAR; y <= END_YEAR; y++) YEARS.push(y)

export function ComparisonTab({ lang }: { lang: Lang }) {
  const [metric, setMetric] = useState<Metric>('mw')
  const [selected, setSelected] = useState<string[]>(['world', '156', '840', '276'])
  const [query, setQuery] = useState('')

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  // Couleur stable par entité sélectionnée
  const colorFor = useMemo(() => {
    const map: Record<string, string> = { world: WORLD_COLOR }
    selected
      .filter((id) => id !== 'world')
      .forEach((id, i) => {
        map[id] = PALETTE[i % PALETTE.length]
      })
    return map
  }, [selected])

  const data = useMemo(() => {
    return YEARS.map((year) => {
      const row: Record<string, number> = { year }
      for (const id of selected) {
        const e = ENTITY_BY_ID[id]
        const p = e?.history.find((h) => h.year === year)
        if (p) row[id] = p[metric]
      }
      return row
    })
  }, [selected, metric])

  const entityName = (id: string) => (id === 'world' ? copy(lang, 'World', 'Wereld') : tr(lang, ENTITY_BY_ID[id]?.name ?? id))
  const filtered = ENTITIES.filter(
    (e) => e.id !== 'world' && tr(lang, e.name).toLowerCase().includes(query.toLowerCase()),
  )

  const fmt = metric === 'mw' ? fmtMW : (v: number) => fmtNumber(v)

  return (
    <div className="animate-fadeup space-y-8">
      <SectionHeader
        kicker={copy(lang, 'Tab 4 · Comparison', 'Tabblad 4 · Vergelijking')}
        title={copy(lang, 'Comparative growth of the global wind fleet', 'Vergelijkende groei van het wereldwijde windpark')}
        intro={copy(
          lang,
          'From the first commercial wind turbine (around 1980) to today. Select “World” and as many countries as you want to overlay curves; switch between capacity (MW) and turbine count.',
          'Van de eerste commerciele windturbine (rond 1980) tot vandaag. Selecteer “Wereld” en zoveel landen als u wilt om curves te combineren; wissel tussen capaciteit (MW) en aantal turbines.',
        )}
      />

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Barre d'outils : sélection de pays */}
        <Panel className="lg:col-span-1 !p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-sm font-700 text-white">{copy(lang, 'Countries', 'Landen')}</h3>
            <span className="text-xs text-slate-500">{selected.length} {copy(lang, 'sel.', 'sel.')}</span>
          </div>

          {/* Monde épinglé */}
          <button
            onClick={() => toggle('world')}
            className={`mb-2 flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-sm font-600 transition-all ${
              selected.includes('world')
                ? 'border-white/30 bg-white/10 text-white'
                : 'border-white/10 text-slate-300 hover:bg-white/5'
            }`}
          >
            <span className="flex h-4 w-4 items-center justify-center rounded" style={{ background: WORLD_COLOR }}>
              {selected.includes('world') && <Check size={12} className="text-ink-950" />}
            </span>
            <Globe size={15} /> {copy(lang, 'World (total)', 'Wereld (totaal)')}
          </button>

          <div className="relative mb-2">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy(lang, 'Search a country…', 'Zoek een land…')}
              className="w-full rounded-lg border border-white/10 bg-ink-950/60 py-2 pl-8 pr-3 text-sm text-slate-200 placeholder:text-slate-600 focus:border-breeze-500/50 focus:outline-none"
            />
          </div>

          <div className="max-h-[420px] space-y-1 overflow-y-auto pr-1">
            {filtered.map((e) => {
              const isSel = selected.includes(e.id)
              return (
                <button
                  key={e.id}
                  onClick={() => toggle(e.id)}
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                    isSel ? 'bg-white/5 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  <span
                    className="flex h-4 w-4 items-center justify-center rounded ring-1 ring-white/10"
                    style={{ background: isSel ? colorFor[e.id] : 'transparent' }}
                  >
                    {isSel && <Check size={12} className="text-ink-950" />}
                  </span>
                  <span className="truncate">{tr(lang, e.name)}</span>
                </button>
              )
            })}
            {filtered.length === 0 && <p className="px-3 py-2 text-xs text-slate-500">{copy(lang, 'No country found.', 'Geen land gevonden.')}</p>}
          </div>
        </Panel>

        {/* Graphique */}
        <Panel className="lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-700 text-white">
                {metric === 'mw' ? copy(lang, 'Cumulative installed capacity', 'Cumulatieve geinstalleerde capaciteit') : copy(lang, 'Installed turbine count', 'Aantal geinstalleerde turbines')}
              </h3>
              <p className="text-xs text-slate-500">
                {GLOBAL_START_YEAR} → {END_YEAR}
              </p>
            </div>
            <SegmentedToggle
              value={metric}
              onChange={setMetric}
              options={[
                { value: 'mw', label: copy(lang, 'Megawatts', 'Megawatt') },
                { value: 'units', label: copy(lang, 'Number of turbines', 'Aantal turbines') },
              ]}
            />
          </div>

          {/* Légende */}
          <div className="mb-3 flex flex-wrap gap-3">
            {selected.map((id) => (
              <span key={id} className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                <span className="inline-block h-2.5 w-4 rounded-full" style={{ background: colorFor[id] }} />
                {entityName(id)}
              </span>
            ))}
            {selected.length === 0 && <span className="text-xs text-slate-500">{copy(lang, 'Select at least one country.', 'Selecteer minstens een land.')}</span>}
          </div>

          <div className="h-[420px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 20, bottom: 4, left: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="year" stroke="#64748b" fontSize={11} tickMargin={6} minTickGap={32} />
                <YAxis
                  stroke="#64748b"
                  fontSize={11}
                  width={64}
                  tickFormatter={(v) =>
                    metric === 'mw'
                      ? v >= 1000
                        ? `${Math.round(v / 1000)} GW`
                        : `${v}`
                      : v >= 1000
                        ? `${Math.round(v / 1000)} k`
                        : `${v}`
                  }
                />
                <Tooltip
                  contentStyle={{
                    background: '#0f1722',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                  labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
                  formatter={(v: number, name: string) => [fmt(v), entityName(name)]}
                />
                {selected.map((id) => (
                  <Line
                    key={id}
                    type="monotone"
                    dataKey={id}
                    name={id}
                    stroke={colorFor[id]}
                    strokeWidth={id === 'world' ? 3 : 2}
                    dot={false}
                    activeDot={{ r: 4 }}
                    connectNulls
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <LocalizedDisclaimer lang={lang} />
    </div>
  )
}
