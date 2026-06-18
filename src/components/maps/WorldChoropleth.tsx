import { useMemo, useRef, useState, type ReactNode } from 'react'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import worldRaw from 'world-atlas/countries-110m.json'
import type { CountrySeries } from '../../data/types'
import { COUNTRY_BY_ISO } from '../../data/windData'
import { heatColor, scaleT, LEGEND_STOPS } from './colorScale'
import { GaugeDial } from './GaugeDial'
import { copy, tr, type Lang } from '../../i18n'

type GeoFeature = {
  type: 'Feature'
  id?: string | number
  properties: { name?: string }
  geometry: unknown
}

const WIDTH = 980
const HEIGHT = 470

// Préparation des features (hors Antarctique) + chemins projetés — calculé une seule fois.
const FEATURES: GeoFeature[] = (() => {
  const fc = feature(worldRaw as never, (worldRaw as never as { objects: { countries: never } }).objects.countries) as unknown as {
    features: GeoFeature[]
  }
  return fc.features.filter((f) => String(f.id) !== '010') // exclut l'Antarctique
})()

const PROJECTION = geoNaturalEarth1().fitExtent(
  [
    [12, 10],
    [WIDTH - 12, HEIGHT - 10],
  ],
  { type: 'FeatureCollection', features: FEATURES } as never,
)
const PATH = geoPath(PROJECTION)
const COMPUTED = FEATURES.map((f) => ({
  f,
  d: PATH(f as never) ?? '',
  centroid: PATH.centroid(f as never),
  data: COUNTRY_BY_ISO[String(f.id)],
}))

interface Props {
  metric: (c: CountrySeries) => number
  max: number
  gaugeValue: (c: CountrySeries) => string
  gaugeUnit: string
  detailLine: (c: CountrySeries) => ReactNode
  onSelect: (c: CountrySeries) => void
  /** label de la métrique pour la légende */
  legendLabel: string
  legendFormat: (t: number) => string
  lang: Lang
}

interface Hover {
  x: number
  y: number
  data?: CountrySeries
  name: string
}

export function WorldChoropleth({
  metric,
  max,
  gaugeValue,
  gaugeUnit,
  detailLine,
  onSelect,
  legendLabel,
  legendFormat,
  lang,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<Hover | null>(null)

  function handleMove(e: React.MouseEvent, item: (typeof COMPUTED)[number]) {
    const rect = wrapRef.current?.getBoundingClientRect()
    if (!rect) return
    setHover({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      data: item.data,
      name: tr(lang, item.data?.name ?? item.f.properties.name ?? copy(lang, 'Country', 'Land')),
    })
  }

  const tooltip = useMemo(() => {
    if (!hover) return null
    const wrapW = wrapRef.current?.clientWidth ?? WIDTH
    const flipX = hover.x > wrapW - 220
    const left = flipX ? hover.x - 12 : hover.x + 16
    return (
      <div
        className="pointer-events-none absolute z-30 w-[210px] -translate-y-1/2 animate-fadeup"
        style={{ left, top: hover.y, transform: `translate(${flipX ? '-100%' : '0'}, -50%)` }}
      >
        <div className="panel border-breeze-500/30 p-3">
          <div className="mb-1 font-display text-sm font-700 text-white">{hover.name}</div>
          {hover.data ? (
            <div className="flex items-center gap-3">
              <GaugeDial
                ratio={scaleT(metric(hover.data), max)}
                value={gaugeValue(hover.data)}
                unit={gaugeUnit}
                size={84}
              />
              <div className="text-xs leading-relaxed text-slate-300">
                {detailLine(hover.data)}
                <div className="mt-1 text-[10px] text-breeze-300">
                  {copy(lang, 'Click for details →', 'Klik voor details →')}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-500">
              {copy(lang, 'Country not tracked in this dataset.', 'Land niet opgenomen in deze dataset.')}
            </div>
          )}
        </div>
      </div>
    )
  }, [hover, max, metric, gaugeValue, gaugeUnit, detailLine])

  return (
    <div ref={wrapRef} className="relative">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full"
        style={{ filter: 'drop-shadow(0 12px 40px rgba(0,0,0,0.5))' }}
        onMouseLeave={() => setHover(null)}
      >
        <rect x="0" y="0" width={WIDTH} height={HEIGHT} fill="transparent" />
        {COMPUTED.map((item, i) => {
          const v = item.data ? metric(item.data) : 0
          const hasData = !!item.data && v > 0
          const fill = hasData ? heatColor(scaleT(v, max)) : item.data ? '#1d3344' : '#16202c'
          const isHover = hover?.name === tr(lang, item.data?.name ?? item.f.properties.name ?? '')
          return (
            <path
              key={i}
              d={item.d}
              fill={fill}
              stroke={isHover ? '#ecfeff' : 'rgba(8,15,22,0.85)'}
              strokeWidth={isHover ? 1.1 : 0.4}
              className={item.data ? 'cursor-pointer transition-[fill,stroke] duration-150' : ''}
              style={{ filter: isHover ? 'brightness(1.25)' : undefined }}
              onMouseEnter={(e) => handleMove(e, item)}
              onMouseMove={(e) => handleMove(e, item)}
              onClick={() => item.data && onSelect(item.data)}
            />
          )
        })}
      </svg>

      {tooltip}

      {/* Légende */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 px-1">
        <span className="text-xs font-medium text-slate-400">{legendLabel}</span>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500">{copy(lang, 'low', 'laag')}</span>
          <div
            className="h-3 w-44 rounded-full ring-1 ring-white/10"
            style={{
              background: `linear-gradient(to right, ${LEGEND_STOPS.map((t) => heatColor(t)).join(',')})`,
            }}
          />
          <span className="text-[10px] text-slate-500">{copy(lang, 'high', 'hoog')} · {legendFormat(1)}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-500">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: '#16202c' }} />{' '}
          {copy(lang, 'not tracked', 'niet gevolgd')}
        </span>
      </div>
    </div>
  )
}
