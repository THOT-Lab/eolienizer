import { MapPin, Plane } from 'lucide-react'
import { PointMap } from '../components/maps/PointMap'
import { ActorGroupsGrid, BarriersSection } from '../components/sector/SectorBlocks'
import { LocalizedDisclaimer, Panel, SectionHeader, Stat } from '../components/ui/primitives'
import { BR_ACTOR_GROUPS, BR_BARRIERS, BR_INTRO, BR_SITES, BR_STATS } from '../data/brabant'
import { copy, tr, type Lang } from '../i18n'

export function BrabantTab({ lang }: { lang: Lang }) {
  const bw = BR_SITES.filter((s) => s.region === 'Brabant wallon')
  const bf = BR_SITES.filter((s) => s.region === 'Brabant flamand')

  return (
    <div className="animate-fadeup space-y-12">
      <SectionHeader
        kicker={copy(lang, 'Tab 6 · Brabant focus', 'Tabblad 6 · Focus Brabant')}
        title={copy(lang, 'Wind power in Brabant: around Brussels, under constraints', 'Windenergie in Brabant: rond Brussel, onder beperkingen')}
        intro={tr(lang, BR_INTRO)}
      />

      {/* Bandeau contrainte aéroport */}
      <Panel className="flex items-start gap-3 border-amberish-500/20 bg-amberish-500/5">
        <Plane size={20} className="mt-0.5 shrink-0 text-amberish-400" />
        <p className="text-sm text-slate-300">
          <strong className="text-amberish-300">{copy(lang, 'Structural constraint:', 'Structurele beperking:')}</strong>{' '}
          {copy(
            lang,
            'Aeronautical servitudes and Brussels Airport (Zaventem) radars, along with defence radars, cover a large share of Brabant, strongly limiting turbine height and the number of sites that can be permitted.',
            'Luchtvaartservitudes en radars van Brussels Airport (Zaventem), samen met defensieradars, bestrijken een groot deel van Brabant en beperken sterk de turbinehoogte en het aantal vergunningsbare sites.',
          )}
        </p>
      </Panel>

      {/* Chiffres clés */}
      <section className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Stat value={`${BR_STATS.totalMW} MW`} label={copy(lang, 'Installed fleet (Brabant)', 'Geinstalleerd park (Brabant)')} />
        <Stat value={BR_STATS.turbines} label={copy(lang, 'Turbines', 'Turbines')} accent="text-leaf-400" />
        <Stat value={BR_STATS.parks} label={copy(lang, 'Farms / sites', 'Parken / sites')} accent="text-breeze-300" />
        <Stat value={`+ ${BR_STATS.added2025MW} MW`} label={copy(lang, 'Installed in 2025', 'Geinstalleerd in 2025')} accent="text-amberish-400" />
        <Stat value={BR_STATS.shareElectricity} label={copy(lang, 'Share of electricity', 'Aandeel elektriciteit')} accent="text-violet-300" />
      </section>

      {/* 1. Analyse sectorielle */}
      <section>
        <div className="mb-5">
          <p className="kicker mb-2">{copy(lang, '1 · Sector analysis', '1 · Sectoranalyse')}</p>
          <h3 className="font-display text-xl font-700 text-white">{copy(lang, 'Players in Brabant', 'Spelers in Brabant')}</h3>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            {copy(
              lang,
              'Active developers in both Brabants, citizen cooperatives (key to local acceptance) and competent institutions (Wallonia / Flanders / air traffic control).',
              'Actieve ontwikkelaars in beide Brabants, burgercooperaties (sleutel voor lokale acceptatie) en bevoegde instellingen (Wallonie / Vlaanderen / luchtverkeersleiding).',
            )}
          </p>
        </div>
        <ActorGroupsGrid groups={BR_ACTOR_GROUPS} lang={lang} />
      </section>

      {/* 2. Carte */}
      <section>
        <div className="mb-5">
          <p className="kicker mb-2">{copy(lang, '2 · Mapping', '2 · Cartografie')}</p>
          <h3 className="font-display text-xl font-700 text-white">
            {copy(lang, 'Installation points in Brabant', 'Installatiepunten in Brabant')}
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            {copy(
              lang,
              'Wind farms in Walloon Brabant and Flemish Brabant around the Brussels Region. Click a point for details.',
              'Windparken in Waals-Brabant en Vlaams-Brabant rond het Brussels Gewest. Klik op een punt voor details.',
            )}
          </p>
        </div>
        <PointMap center={[50.78, 4.5]} zoom={9} sites={BR_SITES} height={500} lang={lang} />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Panel className="!p-4">
            <div className="flex items-center gap-2 text-sm font-600 text-leaf-400">
              <MapPin size={15} /> {copy(lang, 'Walloon Brabant', 'Waals-Brabant')} — {bw.length} sites
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {bw.reduce((s, o) => s + o.capacityMW, 0)} MW · {bw.reduce((s, o) => s + o.turbines, 0)}{' '}
              {copy(lang, 'turbines', 'turbines')} (Perwez, Walhain, Orp-Jauche…).
            </p>
          </Panel>
          <Panel className="!p-4">
            <div className="flex items-center gap-2 text-sm font-600 text-breeze-200">
              <MapPin size={15} /> {copy(lang, 'Flemish Brabant', 'Vlaams-Brabant')} — {bf.length} sites
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {bf.reduce((s, o) => s + o.capacityMW, 0)} MW · {bf.reduce((s, o) => s + o.turbines, 0)}{' '}
              {copy(lang, 'turbines', 'turbines')} (Tienen, Landen, E40/E19 axes…).
            </p>
          </Panel>
        </div>
      </section>

      {/* 3. Barrières */}
      <section>
        <div className="mb-5">
          <p className="kicker mb-2">{copy(lang, '3 · Development constraints', '3 · Ontwikkelingsremmen')}</p>
          <h3 className="font-display text-xl font-700 text-white">
            {copy(lang, 'Brabant-specific barriers', 'Specifieke barrieres in Brabant')}
          </h3>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            {copy(
              lang,
              'Airport servitudes, the language border and dual regional framework, very high peri-urban density, fragmented sites and grid-connection capacity.',
              'Luchthavenservitudes, taalgrens en dubbel regionaal kader, zeer hoge peri-urbane dichtheid, versnipperde sites en aansluitcapaciteit.',
            )}
          </p>
        </div>
        <BarriersSection groups={BR_BARRIERS} lang={lang} />
      </section>

      <LocalizedDisclaimer lang={lang}>
        ⚠️{' '}
        {copy(
          lang,
          'Here “Brabant” groups Walloon Brabant, Flemish Brabant and Brussels-Capital (the former province split in 1995). Sites and capacities are indicative orders of magnitude.',
          '“Brabant” groepeert hier Waals-Brabant, Vlaams-Brabant en Brussel-Hoofdstad (de voormalige provincie gesplitst in 1995). Sites en capaciteiten zijn indicatieve ordegroottes.',
        )}
      </LocalizedDisclaimer>
    </div>
  )
}
