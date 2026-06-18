import { useState } from 'react'
import { ExternalLink, Factory } from 'lucide-react'
import { WorldChoropleth } from '../components/maps/WorldChoropleth'
import { Modal } from '../components/ui/Modal'
import { Chip, LocalizedDisclaimer, Panel, SectionHeader, Stat } from '../components/ui/primitives'
import { ManufacturerThumb } from '../components/ui/ManufacturerThumb'
import {
  COUNTRIES,
  MAX_PRODUCTION_MW,
  PRODUCERS,
  WORLD_TOTALS,
  fmtMW,
  fmtNumber,
} from '../data/windData'
import type { CountrySeries } from '../data/types'
import { copy, tr, type Lang } from '../i18n'

const segmentTone: Record<string, string> = { onshore: 'leaf', offshore: 'breeze', both: 'violet' }
const segmentLabel: Record<string, string> = { onshore: 'Terrestre', offshore: 'Offshore', both: 'Terrestre + Offshore' }

export function ProductionTab({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState<CountrySeries | null>(null)
  const topProd = PRODUCERS.slice(0, 8)

  return (
    <div className="animate-fadeup space-y-8">
      <SectionHeader
        kicker={copy(lang, 'Tab 2 · Production', 'Tabblad 2 · Productie')}
        title={copy(lang, 'Who manufactures wind turbines around the world?', 'Wie produceert windturbines wereldwijd?')}
        intro={copy(
          lang,
          'Map of manufacturing capacity attributed to national turbine makers (MW/year). Hover over a country for the gauge, click to discover its manufacturers, ranges and websites.',
          'Kaart van de productiecapaciteit toegeschreven aan nationale turbinebouwers (MW/jaar). Beweeg over een land voor de meter en klik voor fabrikanten, reeksen en websites.',
        )}
      />

      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <Stat value={fmtMW(WORLD_TOTALS.productionMW)} label={copy(lang, 'Manufacturing capacity / year', 'Productiecapaciteit / jaar')} sub={copy(lang, 'tracked manufacturers', 'gevolgde fabrikanten')} />
        <Stat value={PRODUCERS.length} label={copy(lang, 'Producer countries tracked', 'Gevolgde productielanden')} accent="text-leaf-400" />
        <Stat
          value={fmtNumber(PRODUCERS.reduce((s, c) => s + c.manufacturers.length, 0))}
          label={copy(lang, 'Manufacturers listed', 'Fabrikanten vermeld')}
          accent="text-amberish-400"
        />
        <Stat value="≈ 70 %" label={copy(lang, "China's share", 'Aandeel van China')} sub={copy(lang, 'of global volume', 'van wereldwijd volume')} accent="text-rose-300" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <WorldChoropleth
            metric={(c) => c.annualProductionMW}
            max={MAX_PRODUCTION_MW}
            gaugeValue={(c) => fmtMW(c.annualProductionMW)}
            gaugeUnit="/ an"
            lang={lang}
            detailLine={(c) =>
              c.annualProductionMW > 0 ? (
                <>
                  ≈ {fmtNumber(c.annualProductionUnits)} {copy(lang, 'turbines/year', 'turbines/jaar')}
                  <br />
                  {c.manufacturers.length} {copy(lang, c.manufacturers.length > 1 ? 'manufacturers' : 'manufacturer', c.manufacturers.length > 1 ? 'fabrikanten' : 'fabrikant')}
                </>
              ) : (
                copy(lang, 'No major turbine maker listed.', 'Geen grote turbinebouwer vermeld.')
              )
            }
            onSelect={setSelected}
            legendLabel={copy(lang, 'Manufacturing capacity (MW/year)', 'Productiecapaciteit (MW/jaar)')}
            legendFormat={() => fmtMW(MAX_PRODUCTION_MW)}
          />
        </Panel>

        {/* Classement des producteurs */}
        <Panel>
          <h3 className="mb-4 flex items-center gap-2 font-display text-base font-700 text-white">
            <Factory size={18} className="text-breeze-300" /> {copy(lang, 'Top manufacturing countries', 'Top productielanden')}
          </h3>
          <ul className="space-y-3">
            {topProd.map((c, i) => (
              <li key={c.iso}>
                <button
                  onClick={() => setSelected(c)}
                  className="group w-full text-left"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-slate-200 group-hover:text-white">
                      <span className="w-4 text-xs text-slate-500">{i + 1}</span>
                      {tr(lang, c.name)}
                    </span>
                    <span className="font-display font-600 text-breeze-200">{fmtMW(c.annualProductionMW)}</span>
                  </div>
                  <div className="ml-6 mt-1 h-1.5 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-breeze-500 to-leaf-400"
                      style={{ width: `${(c.annualProductionMW / MAX_PRODUCTION_MW) * 100}%` }}
                    />
                  </div>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate-500">
            {copy(lang, 'Click a country (map or list) for its manufacturer detail sheet.', 'Klik op een land (kaart of lijst) voor de detailfiche van fabrikanten.')}
          </p>
        </Panel>
      </div>

      <LocalizedDisclaimer lang={lang}>
        ⚠️{' '}
        {copy(
          lang,
          'Real manufacturing is globalized (cross-border supply chains). Here it is ',
          'Werkelijke productie is geglobaliseerd (grensoverschrijdende toeleveringsketens). Hier wordt ze ',
        )}
        <strong>
          {copy(
            lang,
            'attributed to the manufacturers’ country of origin',
            'toegewezen aan het land van oorsprong van de fabrikanten',
          )}
        </strong>
        {copy(lang, ' for visualization purposes; orders of magnitude are approximate.', ' voor visualisatie; de ordegroottes zijn benaderend.')}
      </LocalizedDisclaimer>

      {/* Sous-fenêtre : constructeurs du pays */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        lang={lang}
        title={selected ? `${tr(lang, selected.name)} — ${copy(lang, 'wind turbine manufacturing', 'productie van windturbines')}` : ''}
        subtitle={
          selected
            ? `≈ ${fmtMW(selected.annualProductionMW)}/year · ${fmtNumber(selected.annualProductionUnits)} ${copy(lang, 'turbines/year', 'turbines/jaar')}`
            : ''
        }
      >
        {selected && selected.manufacturers.length > 0 ? (
          <div className="space-y-4">
            {selected.manufacturers.map((m) => (
              <div
                key={m.name}
                className="flex items-start gap-4 rounded-xl border border-white/5 bg-ink-900/50 p-4"
              >
                <ManufacturerThumb name={m.name} color={m.color} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-base font-700 text-white">{m.name}</span>
                    <Chip tone={segmentTone[m.segment]}>{tr(lang, segmentLabel[m.segment])}</Chip>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{tr(lang, m.blurb)}</p>
                  <div className="mt-1.5 text-xs text-slate-500">
                    {copy(lang, 'Flagship model', 'Topmodel')}: <span className="text-slate-300">{m.flagship}</span>
                  </div>
                  <a
                    href={m.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-ext mt-2 inline-flex items-center gap-1.5 text-sm"
                  >
                    <ExternalLink size={14} /> {m.website.replace('https://', '')}
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">
            {copy(
              lang,
              'No major turbine manufacturer is listed for this country in this dataset. ',
              'Er is in deze dataset geen grote turbinebouwer voor dit land vermeld. ',
            )}
            {selected ? tr(lang, selected.name) : ''}{' '}
            {copy(
              lang,
              'nevertheless remains an installation market (see the Installation tab).',
              'blijft wel een installatiemarkt (zie het tabblad Installatie).',
            )}
          </p>
        )}
      </Modal>

      {/* note nb pays */}
      <p className="text-center text-xs text-slate-600">
        {COUNTRIES.length} {copy(lang, 'countries tracked in total · demo data.', 'landen in totaal gevolgd · demodata.')}
      </p>
    </div>
  )
}
