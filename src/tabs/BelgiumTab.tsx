import { Anchor, MapPin, Waves } from 'lucide-react'
import { PointMap } from '../components/maps/PointMap'
import { ActorGroupsGrid, BarriersSection } from '../components/sector/SectorBlocks'
import { Chip, LocalizedDisclaimer, Panel, SectionHeader, Stat } from '../components/ui/primitives'
import { BE_ACTOR_GROUPS, BE_BARRIERS, BE_SITES, BE_STATS } from '../data/belgium'
import { copy, type Lang } from '../i18n'

export function BelgiumTab({ lang }: { lang: Lang }) {
  const offshore = BE_SITES.filter((s) => s.type === 'offshore')
  const onshore = BE_SITES.filter((s) => s.type === 'onshore')

  return (
    <div className="animate-fadeup space-y-12">
      <SectionHeader
        kicker={copy(lang, 'Tab 5 · Belgium focus', 'Tabblad 5 · Focus Belgie')}
        title={copy(lang, 'Wind power in Belgium: a dense sector across land and sea', 'Windenergie in Belgie: een dichte sector op land en zee')}
        intro={copy(
          lang,
          'With a small but very windy North Sea area and a densely populated inland territory, Belgium moved early into offshore wind. Relative to its maritime area, the country is one of Europe’s offshore pioneers.',
          'Met een kleine maar zeer winderige Noordzeezone en een dichtbevolkt binnenland zette Belgie vroeg in op offshore wind. Ten opzichte van zijn maritieme oppervlakte behoort het land tot de offshorepioniers van Europa.',
        )}
      />

      {/* Chiffres clés */}
      <section className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Stat value={`${(BE_STATS.totalMW / 1000).toFixed(1)} GW`} label={copy(lang, 'Total installed fleet', 'Totaal geinstalleerd park')} />
        <Stat value={`${(BE_STATS.offshoreMW / 1000).toFixed(2)} GW`} label={copy(lang, 'Offshore (North Sea)', 'Offshore (Noordzee)')} accent="text-breeze-300" />
        <Stat value={`${(BE_STATS.onshoreMW / 1000).toFixed(1)} GW`} label={copy(lang, 'Onshore', 'Onshore')} accent="text-leaf-400" />
        <Stat value={BE_STATS.offshoreFarms} label={copy(lang, 'Offshore farms', 'Offshoreparken')} />
        <Stat value={BE_STATS.shareElectricity} label={copy(lang, 'Share of electricity', 'Aandeel elektriciteit')} accent="text-amberish-400" />
        <Stat value={`+ ${BE_STATS.futureZoneMW / 1000} GW`} label="Princess Elisabeth Zone" sub={copy(lang, 'planned', 'gepland')} accent="text-violet-300" />
      </section>

      {/* 1. Analyse sectorielle */}
      <section>
        <div className="mb-5">
          <p className="kicker mb-2">{copy(lang, '1 · Sector analysis', '1 · Sectoranalyse')}</p>
          <h3 className="font-display text-xl font-700 text-white">{copy(lang, 'Players in the Belgian wind sector', 'Spelers in de Belgische windsector')}</h3>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            {copy(
              lang,
              'Onshore and offshore developers, manufacturers, grid operator, federations, citizen cooperatives, regulators and research. Each player links to its official site.',
              'Onshore- en offshoreontwikkelaars, fabrikanten, netbeheerder, federaties, burgercooperaties, regulatoren en onderzoek. Elke speler linkt naar zijn officiele site.',
            )}
          </p>
        </div>
        <ActorGroupsGrid groups={BE_ACTOR_GROUPS} lang={lang} />
      </section>

      {/* 2. Carte des installations */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="kicker mb-2">{copy(lang, '2 · Mapping', '2 · Cartografie')}</p>
            <h3 className="font-display text-xl font-700 text-white">{copy(lang, 'Installation points in Belgium', 'Installatiepunten in Belgie')}</h3>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              {copy(
                lang,
                'The 8 offshore farms in the first North Sea zone and a selection of onshore farms. Click a point for details (capacity, turbines, operator).',
                'De 8 offshoreparken in de eerste Noordzeezone en een selectie onshoreparken. Klik op een punt voor details (capaciteit, turbines, exploitant).',
              )}
            </p>
          </div>
          <div className="flex gap-2">
            <Chip tone="breeze"><Waves size={12} /> Offshore</Chip>
            <Chip tone="leaf"><MapPin size={12} /> {copy(lang, 'Onshore', 'Onshore')}</Chip>
          </div>
        </div>
        <PointMap center={[51.0, 4.2]} zoom={7} sites={BE_SITES} height={500} lang={lang} />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Panel className="!p-4">
            <div className="flex items-center gap-2 text-sm font-600 text-breeze-200">
              <Anchor size={15} /> Offshore — {offshore.length} {copy(lang, 'farms', 'parken')}
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {offshore.reduce((s, o) => s + o.turbines, 0)} turbines ·{' '}
              {(offshore.reduce((s, o) => s + o.capacityMW, 0) / 1000).toFixed(2)} GW {copy(lang, 'concentrated over', 'geconcentreerd op')}
              {' '}~238 km².
            </p>
          </Panel>
          <Panel className="!p-4">
            <div className="flex items-center gap-2 text-sm font-600 text-leaf-400">
              <MapPin size={15} /> Onshore — {copy(lang, 'main clusters', 'belangrijkste clusters')}
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {copy(
                lang,
                `Ports (Ghent, Antwerp, Zeebrugge), motorway axes and agricultural plateaus in Wallonia and Flanders. ${onshore.length} sites shown (sample).`,
                `Havens (Gent, Antwerpen, Zeebrugge), autosnelwegassen en landbouwplateaus in Wallonie en Vlaanderen. ${onshore.length} sites weergegeven (steekproef).`,
              )}
            </p>
          </Panel>
        </div>
      </section>

      {/* 3. Barrières au développement */}
      <section>
        <div className="mb-5">
          <p className="kicker mb-2">{copy(lang, '3 · Development constraints', '3 · Ontwikkelingsremmen')}</p>
          <h3 className="font-display text-xl font-700 text-white">
            {copy(lang, 'Legal, social and technical barriers', 'Juridische, sociale en technische barrieres')}
          </h3>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            {copy(
              lang,
              'Why adding more MW remains difficult in Belgium: fragmented institutional powers, radars, population density, saturated maritime space and grid congestion.',
              'Waarom extra MW installeren moeilijk blijft in Belgie: versnipperde bevoegdheden, radars, bevolkingsdichtheid, verzadigde maritieme ruimte en netcongestie.',
            )}
          </p>
        </div>
        <BarriersSection groups={BE_BARRIERS} lang={lang} />
      </section>

      <LocalizedDisclaimer lang={lang}>
        ⚠️{' '}
        {copy(
          lang,
          'Farm locations and capacities are orders of magnitude from public sources (approximate onshore positions). Verify with operators and regulators.',
          'Locaties en capaciteiten van parken zijn ordegroottes uit publieke bronnen (benaderende onshoreposities). Verifieer bij exploitanten en regulatoren.',
        )}
      </LocalizedDisclaimer>
    </div>
  )
}
