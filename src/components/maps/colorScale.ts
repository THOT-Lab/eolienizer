// Échelle de couleur séquentielle multi-arrêts (heatmap éolien) + interpolation hex.

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

function rgbToHex(r: number, g: number, b: number): string {
  const c = (n: number) => Math.round(n).toString(16).padStart(2, '0')
  return `#${c(r)}${c(g)}${c(b)}`
}

// Arrêts : faible → fort
const STOPS = ['#16344a', '#0e7490', '#06b6d4', '#22c55e', '#a3e635', '#f59e0b']

export function heatColor(t: number): string {
  const clamped = Math.max(0, Math.min(1, t))
  const scaled = clamped * (STOPS.length - 1)
  const i = Math.floor(scaled)
  if (i >= STOPS.length - 1) return STOPS[STOPS.length - 1]
  const frac = scaled - i
  const [r1, g1, b1] = hexToRgb(STOPS[i])
  const [r2, g2, b2] = hexToRgb(STOPS[i + 1])
  return rgbToHex(r1 + (r2 - r1) * frac, g1 + (g2 - g1) * frac, b1 + (b2 - b1) * frac)
}

/** Compression non linéaire (racine) pour étaler des valeurs sur plusieurs ordres de grandeur. */
export function scaleT(value: number, max: number): number {
  if (max <= 0) return 0
  return Math.sqrt(value / max)
}

export const LEGEND_STOPS = [0, 0.25, 0.5, 0.75, 1]
