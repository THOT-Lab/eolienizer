import { useState } from 'react'
import { ArrowRight, Check, Wind, X } from 'lucide-react'
import { TURBINE_TYPES, PHYSICS_FACTS, type SpecRow } from '../data/turbines'
import { TurbineDiagram } from '../components/diagrams/TurbineDiagram'
import { Chip, Panel, SectionHeader } from '../components/ui/primitives'
import { copy, tr, type Lang } from '../i18n'

function SpecList({ rows, accent, lang }: { rows: SpecRow[]; accent: string; lang: Lang }) {
  return (
    <dl className="space-y-2.5">
      {rows.map((r) => (
        <div key={r.label} className="flex flex-col gap-1 border-b border-white/5 pb-2.5 last:border-0">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-sm text-slate-400">{tr(lang, r.label)}</dt>
            <dd className="text-right font-display text-sm font-600 text-white">{tr(lang, r.value)}</dd>
          </div>
          {r.bar !== undefined && (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
              <div className="h-full rounded-full" style={{ width: `${r.bar * 100}%`, background: accent }} />
            </div>
          )}
        </div>
      ))}
    </dl>
  )
}

export function TechnologyTab({ lang }: { lang: Lang }) {
  const [selectedId, setSelectedId] = useState(TURBINE_TYPES[0].id)
  const selected = TURBINE_TYPES.find((t) => t.id === selectedId)!

  return (
    <div className="animate-fadeup space-y-10">
      <SectionHeader
        kicker={copy(lang, 'Tab 1 · Technology', 'Tabblad 1 · Technologie')}
        title={copy(lang, 'How does a wind turbine work, and what are the main types?', 'Hoe werkt een windturbine, en wat zijn de belangrijkste types?')}
        intro={copy(
          lang,
          'A wind turbine converts the kinetic energy of wind into electricity. Available power grows with the cube of wind speed: this is why large rotors and tall towers matter. A quick tour of the physics, then the main turbine families.',
          'Een windturbine zet de kinetische energie van wind om in elektriciteit. Het beschikbare vermogen groeit met de derde macht van de windsnelheid: daarom zijn grote rotoren en hoge masten zo belangrijk. Eerst de fysica, daarna de belangrijkste turbinefamilies.',
        )}
      />

      {/* Principes physiques */}
      <section>
        <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-600 text-white">
          <Wind size={18} className="text-breeze-300" /> {copy(lang, 'The 4 key principles', 'De 4 kernprincipes')}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHYSICS_FACTS.map((f) => (
            <Panel key={f.title} className="!p-4">
              <div className="text-sm font-600 text-breeze-200">{tr(lang, f.title)}</div>
              <div className="my-2 rounded-lg bg-ink-950/60 px-3 py-2 text-center font-mono text-sm text-leaf-400 ring-1 ring-white/5">
                {f.formula}
              </div>
              <p className="text-xs leading-relaxed text-slate-400">{tr(lang, f.text)}</p>
            </Panel>
          ))}
        </div>
      </section>

      {/* Sélecteur de type */}
      <section>
        <h3 className="mb-4 font-display text-lg font-600 text-white">{copy(lang, 'Wind turbine types', 'Types windturbines')}</h3>
        <div className="flex flex-wrap gap-2">
          {TURBINE_TYPES.map((t) => {
            const isActive = t.id === selectedId
            return (
              <button
                key={t.id}
                onClick={() => setSelectedId(t.id)}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? 'border-breeze-500/50 bg-breeze-500/10 text-white shadow-glow'
                    : 'border-white/10 bg-ink-900/50 text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: t.accent }}
                />
                {tr(lang, t.name.split('—')[1]?.trim() ?? t.name)}
                <span className="hidden rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400 sm:inline">
                  {t.axis === 'Vertical' ? copy(lang, 'V. axis', 'V-as') : copy(lang, 'H. axis', 'H-as')}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Détail du type sélectionné */}
      <section className="grid gap-6 lg:grid-cols-5">
        {/* Schéma coté */}
        <Panel className="lg:col-span-3 !p-0 overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/5 px-5 py-3">
            <div>
              <div className="font-display text-base font-700 text-white">{tr(lang, selected.name)}</div>
              <div className="text-xs text-slate-400">{tr(lang, selected.tagline)}</div>
            </div>
            <Chip tone={selected.family === 'VAWT' ? 'violet' : 'breeze'}>{selected.family}</Chip>
          </div>
          <div
            className="aspect-[4/5] w-full bg-grid-faint sm:aspect-[16/12]"
            style={{ backgroundSize: '28px 28px' }}
          >
            <TurbineDiagram type={selected} lang={lang} />
          </div>
        </Panel>

        {/* Caractéristiques */}
        <div className="space-y-5 lg:col-span-2">
          <Panel>
            <p className="text-sm leading-relaxed text-slate-300">{tr(lang, selected.description)}</p>
          </Panel>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Panel>
              <h4 className="mb-3 flex items-center gap-2 text-sm font-700 uppercase tracking-wide text-breeze-300">
                {copy(lang, 'Physical characteristics', 'Fysieke kenmerken')}
              </h4>
              <SpecList rows={selected.physical} accent={selected.accent} lang={lang} />
            </Panel>
            <Panel>
              <h4 className="mb-3 flex items-center gap-2 text-sm font-700 uppercase tracking-wide text-leaf-400">
                {copy(lang, 'Energy characteristics', 'Energiekenmerken')}
              </h4>
              <SpecList rows={selected.energy} accent="#22c55e" lang={lang} />
            </Panel>
          </div>
        </div>
      </section>

      {/* Avantages / limites / usage */}
      <section className="grid gap-5 md:grid-cols-3">
        <Panel>
          <h4 className="mb-3 text-sm font-700 text-leaf-400">{copy(lang, 'Advantages', 'Voordelen')}</h4>
          <ul className="space-y-2">
            {selected.pros.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-slate-300">
                <Check size={16} className="mt-0.5 shrink-0 text-leaf-400" /> {tr(lang, p)}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <h4 className="mb-3 text-sm font-700 text-rose-300">{copy(lang, 'Limits', 'Beperkingen')}</h4>
          <ul className="space-y-2">
            {selected.cons.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm text-slate-300">
                <X size={16} className="mt-0.5 shrink-0 text-rose-300" /> {tr(lang, c)}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel className="bg-gradient-to-br from-breeze-500/10 to-transparent">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-700 text-breeze-200">
            <ArrowRight size={16} /> {copy(lang, 'Typical use cases', 'Typische toepassingen')}
          </h4>
          <p className="text-sm leading-relaxed text-slate-300">{tr(lang, selected.useCase)}</p>
        </Panel>
      </section>

      {/* Tableau récapitulatif puissances */}
      <section>
        <h3 className="mb-4 font-display text-lg font-600 text-white">{copy(lang, 'Family comparison', 'Vergelijking van families')}</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TURBINE_TYPES.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setSelectedId(t.id)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="panel group p-4 text-left transition-all hover:border-breeze-500/30 hover:shadow-glow"
            >
              <div className="flex items-center justify-between">
                <span className="inline-block h-3 w-3 rounded-full" style={{ background: t.accent }} />
                <Chip tone={t.family === 'VAWT' ? 'violet' : 'breeze'}>{t.axis === 'Vertical' ? copy(lang, 'Vertical', 'Verticaal') : copy(lang, 'Horizontal', 'Horizontaal')}</Chip>
              </div>
              <div className="mt-2 font-display text-sm font-700 text-white">
                {tr(lang, t.name.split('—')[1]?.trim() ?? t.name)}
              </div>
              <div className="mt-1 text-xs text-slate-400">{t.physical[0].value} · {copy(lang, 'CF', 'CF')} {t.energy.find((e) => e.label.includes('charge'))?.value}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
