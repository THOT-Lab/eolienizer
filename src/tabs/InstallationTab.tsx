import { useState } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Globe2, TrendingUp } from 'lucide-react'
import { WorldChoropleth } from '../components/maps/WorldChoropleth'
import { Modal } from '../components/ui/Modal'
import { LocalizedDisclaimer, Panel, SectionHeader, Stat } from '../components/ui/primitives'
import {
  COUNTRIES,
  MAX_CUMULATIVE_MW,
  WORLD_TOTALS,
  fmtMW,
  fmtNumber,
} from '../data/windData'
import type { CountrySeries } from '../data/types'
import { copy, tr, type Lang } from '../i18n'

function chartData(c: CountrySeries) {
  return c.history.filter((h) => h.year >= c.startYear - 1)
}

export function InstallationTab({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState<CountrySeries | null>(null)
  const top = COUNTRIES.slice(0, 8)

  return (
    <div className="animate-fadeup space-y-8">
      <SectionHeader
        kicker={copy(lang, 'Tab 3 · Installation', 'Tabblad 3 · Installatie')}
        title={copy(lang, 'How many wind turbines are installed, and where?', 'Hoeveel windturbines zijn geinstalleerd, en waar?')}
        intro={copy(
          lang,
          'Map of cumulative wind fleet capacity (installed MW). Hover over a country for the total-fleet gauge, click for the detail sheet: installation history since the first turbine and additions in 2025.',
          'Kaart van het cumulatieve windpark (geinstalleerde MW). Beweeg over een land voor de meter van het totale park en klik voor de detailfiche: installatiegeschiedenis sinds de eerste turbine en toevoegingen in 2025.',
        )}
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat value={fmtMW(WORLD_TOTALS.cumulativeMW)} label={copy(lang, 'Installed fleet (cumulative)', 'Geinstalleerd park (cumulatief)')} sub={copy(lang, 'world, end 2025', 'wereld, eind 2025')} />
        <Stat value={fmtNumber(WORLD_TOTALS.cumulativeUnits)} label={copy(lang, 'Installed turbines', 'Geinstalleerde turbines')} accent="text-leaf-400" />
        <Stat value={`+ ${fmtMW(WORLD_TOTALS.addedMW2025)}`} label={copy(lang, 'Added in 2025', 'Toegevoegd in 2025')} accent="text-amberish-400" />
        <Stat value={WORLD_TOTALS.countriesTracked} label={copy(lang, 'Countries tracked', 'Gevolgde landen')} accent="text-breeze-300" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <WorldChoropleth
            metric={(c) => c.cumulativeMW}
            max={MAX_CUMULATIVE_MW}
            gaugeValue={(c) => fmtMW(c.cumulativeMW)}
            gaugeUnit={copy(lang, 'installed', 'geinstalleerd')}
            lang={lang}
            detailLine={(c) => (
              <>
                ≈ {fmtNumber(c.cumulativeUnits)} {copy(lang, 'turbines', 'turbines')}
                <br />
                <span className="text-amberish-400">+ {fmtMW(c.addedMW2025)} {copy(lang, 'in 2025', 'in 2025')}</span>
              </>
            )}
            onSelect={setSelected}
            legendLabel={copy(lang, 'Installed fleet (cumulative MW)', 'Geinstalleerd park (cumulatieve MW)')}
            legendFormat={() => fmtMW(MAX_CUMULATIVE_MW)}
          />
        </Panel>

        <Panel>
          <h3 className="mb-4 flex items-center gap-2 font-display text-base font-700 text-white">
            <Globe2 size={18} className="text-breeze-300" /> {copy(lang, 'Top installation countries', 'Top installatielanden')}
          </h3>
          <ul className="space-y-3">
            {top.map((c, i) => (
              <li key={c.iso}>
                <button onClick={() => setSelected(c)} className="group w-full text-left">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-slate-200 group-hover:text-white">
                      <span className="w-4 text-xs text-slate-500">{i + 1}</span>
                      {tr(lang, c.name)}
                    </span>
                    <span className="font-display font-600 text-breeze-200">{fmtMW(c.cumulativeMW)}</span>
                  </div>
                  <div className="ml-6 mt-1 h-1.5 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-leaf-500 to-breeze-400"
                      style={{ width: `${(c.cumulativeMW / MAX_CUMULATIVE_MW) * 100}%` }}
                    />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <LocalizedDisclaimer lang={lang} />

      {/* Sous-fenêtre : détails + historique */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        lang={lang}
        title={selected ? `${tr(lang, selected.name)} — ${copy(lang, 'installed wind fleet', 'geinstalleerd windpark')}` : ''}
        subtitle={selected ? `${copy(lang, 'First turbine', 'Eerste turbine')}: ${selected.startYear} · ${copy(lang, 'region', 'regio')} ${tr(lang, selected.region)}` : ''}
        maxWidth="max-w-4xl"
      >
        {selected && (
          <div className="space-y-6">
            <div className="grid gap-3 sm:grid-cols-4">
              <Stat value={fmtMW(selected.cumulativeMW)} label={copy(lang, 'Cumulative capacity', 'Cumulatieve capaciteit')} />
              <Stat value={fmtNumber(selected.cumulativeUnits)} label={copy(lang, 'Turbines', 'Turbines')} accent="text-leaf-400" />
              <Stat
                value={`+ ${fmtMW(selected.addedMW2025)}`}
                label={copy(lang, 'Installed in 2025', 'Geinstalleerd in 2025')}
                sub={`≈ ${fmtNumber(selected.addedUnits2025)} ${copy(lang, 'machines', 'machines')}`}
                accent="text-amberish-400"
              />
              <Stat
                value={`${((selected.cumulativeMW / WORLD_TOTALS.cumulativeMW) * 100).toFixed(1)} %`}
                label={copy(lang, 'World share', 'Wereldaandeel')}
                accent="text-breeze-300"
              />
            </div>

            <div>
              <h4 className="mb-2 flex items-center gap-2 text-sm font-700 text-white">
                <TrendingUp size={16} className="text-leaf-400" /> {copy(lang, 'Installation history (cumulative capacity)', 'Installatiegeschiedenis (cumulatieve capaciteit)')}
              </h4>
              <div className="h-64 w-full rounded-xl border border-white/5 bg-ink-950/40 p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData(selected)} margin={{ top: 10, right: 16, bottom: 4, left: 0 }}>
                    <defs>
                      <linearGradient id="instGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.55} />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="year" stroke="#64748b" fontSize={11} tickMargin={6} minTickGap={28} />
                    <YAxis
                      stroke="#64748b"
                      fontSize={11}
                      width={56}
                      tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)} GW` : `${v}`)}
                    />
                    <Tooltip
                      contentStyle={{
                        background: '#0f1722',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 12,
                        fontSize: 12,
                      }}
                      labelStyle={{ color: '#e2e8f0' }}
                      formatter={(v: number) => [fmtMW(v), copy(lang, 'Cumulative fleet', 'Cumulatief park')]}
                    />
                    <Area
                      type="monotone"
                      dataKey="mw"
                      stroke="#22d3ee"
                      strokeWidth={2}
                      fill="url(#instGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {copy(
                  lang,
                  `Curve reconstructed by sigmoid interpolation between commissioning (${selected.startYear}) and the end-2025 cumulative total; order of magnitude.`,
                  `Curve gereconstrueerd met sigmoide interpolatie tussen ingebruikname (${selected.startYear}) en het cumulatieve totaal eind 2025; ordegrootte.`,
                )}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
