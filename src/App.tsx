import { useState } from 'react'
import { BookOpen, Factory, Flag, Globe2, LineChart, MapPin } from 'lucide-react'
import { Header, type TabDef } from './components/layout/Header'
import { TechnologyTab } from './tabs/TechnologyTab'
import { ProductionTab } from './tabs/ProductionTab'
import { InstallationTab } from './tabs/InstallationTab'
import { ComparisonTab } from './tabs/ComparisonTab'
import { BelgiumTab } from './tabs/BelgiumTab'
import { BrabantTab } from './tabs/BrabantTab'
import { copy, type Lang } from './i18n'

export default function App() {
  const [active, setActive] = useState('tech')
  const [lang, setLang] = useState<Lang>('en')
  const tabs: TabDef[] = [
    { id: 'tech', label: copy(lang, 'Technology', 'Technologie'), short: copy(lang, 'Tech', 'Tech'), icon: BookOpen },
    { id: 'production', label: copy(lang, 'Production', 'Productie'), short: copy(lang, 'Prod.', 'Prod.'), icon: Factory },
    { id: 'installation', label: copy(lang, 'Installation', 'Installatie'), short: copy(lang, 'Install.', 'Inst.'), icon: Globe2 },
    { id: 'comparison', label: copy(lang, 'Comparison', 'Vergelijking'), short: copy(lang, 'Compare', 'Verg.'), icon: LineChart },
    { id: 'belgium', label: copy(lang, 'Belgium', 'Belgie'), short: copy(lang, 'Belgium', 'Belgie'), icon: Flag },
    { id: 'brabant', label: 'Brabant', short: 'Brabant', icon: MapPin },
  ]

  return (
    <div className="min-h-screen">
      <Header tabs={tabs} active={active} onSelect={setActive} lang={lang} onLangChange={setLang} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {active === 'tech' && <TechnologyTab lang={lang} />}
        {active === 'production' && <ProductionTab lang={lang} />}
        {active === 'installation' && <InstallationTab lang={lang} />}
        {active === 'comparison' && <ComparisonTab lang={lang} />}
        {active === 'belgium' && <BelgiumTab lang={lang} />}
        {active === 'brabant' && <BrabantTab lang={lang} />}
      </main>
      <footer className="border-t border-white/5 py-8 text-center text-xs text-slate-500">
        <p>
          <strong className="text-slate-400">Eolienizer</strong> —{' '}
          {copy(
            lang,
            'THOT Labs demonstrator · approximate educational data (GWEC / IRENA / WindEurope).',
            'THOT Labs-demo · benaderende educatieve gegevens (GWEC / IRENA / WindEurope).',
          )}
        </p>
        <p className="mt-1">
          {copy(lang, 'Mapping', 'Cartografie')}: Natural Earth · d3-geo · Leaflet · Recharts.
        </p>
      </footer>
    </div>
  )
}
