import 'leaflet/dist/leaflet.css'
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'
import type { WindSite } from '../../data/belgium'
import { copy, tr, type Lang } from '../../i18n'

const TYPE_COLOR: Record<WindSite['type'], string> = {
  offshore: '#22d3ee',
  onshore: '#4ade80',
}

function radiusFor(mw: number): number {
  return Math.max(5, Math.min(18, 4 + Math.sqrt(mw) * 0.8))
}

export function PointMap({
  center,
  zoom,
  sites,
  height = 460,
  lang,
}: {
  center: [number, number]
  zoom: number
  sites: WindSite[]
  height?: number
  lang: Lang
}) {
  return (
    <div className="overflow-hidden rounded-xl ring-1 ring-white/10" style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
        worldCopyJump
      >
        <TileLayer
          attribution='&copy; OpenStreetMap &copy; CARTO'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {sites.map((s) => (
          <CircleMarker
            key={s.name}
            center={[s.lat, s.lon]}
            radius={radiusFor(s.capacityMW)}
            pathOptions={{
              color: TYPE_COLOR[s.type],
              weight: 1.5,
              fillColor: TYPE_COLOR[s.type],
              fillOpacity: 0.45,
            }}
          >
            <Popup>
              <div className="space-y-1">
                <div className="font-display text-sm font-bold text-white">{tr(lang, s.name)}</div>
                <div className="text-xs">
                  <span
                    className="mr-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold"
                    style={{ background: TYPE_COLOR[s.type] + '33', color: TYPE_COLOR[s.type] }}
                  >
                    {s.type === 'offshore' ? 'Offshore' : copy(lang, 'Onshore', 'Onshore')}
                  </span>
                  {tr(lang, s.region)}
                </div>
                <div className="text-xs text-slate-300">
                  <strong>{s.capacityMW} MW</strong> · {s.turbines}{' '}
                  {copy(lang, 'turbines', 'turbines')}
                </div>
                <div className="text-xs text-slate-400">
                  {copy(lang, 'Operator', 'Exploitant')}: {tr(lang, s.operator)}
                  {s.commissioned ? ` · ${s.commissioned}` : ''}
                </div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
}
