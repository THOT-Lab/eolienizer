import type { CountryAnchor, CountrySeries, HistoryPoint, Manufacturer } from './types'

/**
 * Données éoliennes mondiales — ordres de grandeur réalistes inspirés des rapports
 * GWEC / IRENA / WindEurope (fin 2024 → projection 2025). Chiffres APPROXIMATIFS,
 * destinés à la démonstration. Les séries historiques sont reconstruites par
 * interpolation sigmoïde à partir d'ancrages (année de départ + cumul 2025).
 */

// ──────────────────────────────────────────────────────────────────────────
// Constructeurs (référencés par pays dans l'onglet Production)
// ──────────────────────────────────────────────────────────────────────────
const M: Record<string, Manufacturer> = {
  goldwind: {
    name: 'Goldwind', segment: 'both', flagship: 'GWH191-6.7 / GWH252-16MW',
    website: 'https://www.goldwind.com', color: '#16a34a',
    blurb: "Leader mondial du volume, technologie à entraînement direct (PMDD).",
  },
  envision: {
    name: 'Envision Energy', segment: 'both', flagship: 'EN-220/8.5 · Model Y',
    website: 'https://www.envision-group.com', color: '#0ea5e9',
    blurb: 'Constructeur chinois très intégré, plateformes onshore et offshore.',
  },
  mingyang: {
    name: 'Mingyang Smart Energy', segment: 'offshore', flagship: 'MySE 18.X-20MW',
    website: 'https://www.myse.com.cn', color: '#f59e0b',
    blurb: 'Champion offshore chinois, plus grandes turbines du marché.',
  },
  windey: {
    name: 'Windey', segment: 'onshore', flagship: 'WD series',
    website: 'https://www.windey.cn', color: '#22c55e',
    blurb: 'Spécialiste onshore, sites à vent faible et moyen.',
  },
  envisionCrrc: {
    name: 'CRRC Wind Power', segment: 'both', flagship: 'CRRC 6.X MW',
    website: 'https://www.crrcgc.cc', color: '#ef4444',
    blurb: 'Branche éolienne du géant ferroviaire CRRC.',
  },
  dongfang: {
    name: 'Dongfang Electric', segment: 'offshore', flagship: 'DEW-18MW',
    website: 'https://www.dongfang.com', color: '#3b82f6',
    blurb: "Records de puissance offshore unitaire en mer de Chine.",
  },
  shanghai: {
    name: 'Shanghai Electric', segment: 'offshore', flagship: 'SEW 16.X MW',
    website: 'https://www.shanghai-electric.com', color: '#8b5cf6',
    blurb: 'Fort sur les grands projets offshore chinois.',
  },
  sany: {
    name: 'Sany Renewable Energy', segment: 'onshore', flagship: 'SI series',
    website: 'https://www.sanygroup.com', color: '#dc2626',
    blurb: 'Industriel diversifié, montée rapide sur l’onshore.',
  },
  vestas: {
    name: 'Vestas', segment: 'both', flagship: 'EnVentus V162 · V236-15.0 MW',
    website: 'https://www.vestas.com', color: '#1e3a8a',
    blurb: 'Leader occidental historique, base installée mondiale n°1 hors Chine.',
  },
  enercon: {
    name: 'Enercon', segment: 'onshore', flagship: 'E-160 EP5 · E-175 EP5',
    website: 'https://www.enercon.de', color: '#0d9488',
    blurb: 'Pionnier de l’entraînement direct sans multiplicateur.',
  },
  nordex: {
    name: 'Nordex Group', segment: 'onshore', flagship: 'Delta4000 N175/6.X',
    website: 'https://www.nordex-online.com', color: '#0891b2',
    blurb: 'Onshore européen, intégré avec Acciona Windpower.',
  },
  siemensGamesa: {
    name: 'Siemens Gamesa', segment: 'both', flagship: 'SG 14-236 DD · SG 6.6-170',
    website: 'https://www.siemensgamesa.com', color: '#14b8a6',
    blurb: 'Co-leader offshore mondial, turbine à entraînement direct.',
  },
  acciona: {
    name: 'Acciona / Nordex',
    segment: 'onshore', flagship: 'AW3000 · Nordex Delta',
    website: 'https://www.acciona.com', color: '#ef4444',
    blurb: 'Développeur-constructeur espagnol intégré.',
  },
  geVernova: {
    name: 'GE Vernova', segment: 'both', flagship: 'Sierra 3.X · Haliade-X 14MW',
    website: 'https://www.gevernova.com', color: '#2563eb',
    blurb: "Constructeur américain, Haliade-X offshore et plateforme onshore.",
  },
  suzlon: {
    name: 'Suzlon', segment: 'onshore', flagship: 'S144 3.X MW',
    website: 'https://www.suzlon.com', color: '#e11d48',
    blurb: 'Leader indien de l’onshore, forte base domestique.',
  },
} satisfies Record<string, Manufacturer>

// ──────────────────────────────────────────────────────────────────────────
// Ancrages pays  (cumul = fin 2025, approx.)
// ──────────────────────────────────────────────────────────────────────────
export const COUNTRY_ANCHORS: CountryAnchor[] = [
  {
    iso: '156', iso3: 'CHN', name: 'Chine', region: 'Asie', startYear: 1990,
    cumulativeMW: 590000, cumulativeUnits: 205000, addedMW2025: 78000, addedUnits2025: 11500,
    annualProductionMW: 95000, annualProductionUnits: 14000, midpoint: 2018, steepness: 0.33,
    manufacturers: [M.goldwind, M.envision, M.mingyang, M.windey, M.envisionCrrc, M.dongfang, M.shanghai, M.sany],
  },
  {
    iso: '840', iso3: 'USA', name: 'États-Unis', region: 'Amérique du Nord', startYear: 1981,
    cumulativeMW: 155000, cumulativeUnits: 74000, addedMW2025: 7200, addedUnits2025: 1700,
    annualProductionMW: 9000, annualProductionUnits: 1900, midpoint: 2014, steepness: 0.26,
    manufacturers: [M.geVernova],
  },
  {
    iso: '276', iso3: 'DEU', name: 'Allemagne', region: 'Europe', startYear: 1987,
    cumulativeMW: 73000, cumulativeUnits: 30000, addedMW2025: 3800, addedUnits2025: 700,
    annualProductionMW: 7000, annualProductionUnits: 1400, midpoint: 2012, steepness: 0.27,
    manufacturers: [M.enercon, M.nordex],
  },
  {
    iso: '356', iso3: 'IND', name: 'Inde', region: 'Asie', startYear: 1992,
    cumulativeMW: 49000, cumulativeUnits: 31000, addedMW2025: 3500, addedUnits2025: 1200,
    annualProductionMW: 4000, annualProductionUnits: 1500, midpoint: 2015, steepness: 0.26,
    manufacturers: [M.suzlon],
  },
  {
    iso: '076', iso3: 'BRA', name: 'Brésil', region: 'Amérique du Sud', startYear: 2005,
    cumulativeMW: 34000, cumulativeUnits: 12000, addedMW2025: 3600, addedUnits2025: 1100,
    annualProductionMW: 2500, annualProductionUnits: 800, midpoint: 2018, steepness: 0.34,
    manufacturers: [],
  },
  {
    iso: '724', iso3: 'ESP', name: 'Espagne', region: 'Europe', startYear: 1991,
    cumulativeMW: 32000, cumulativeUnits: 22000, addedMW2025: 1400, addedUnits2025: 350,
    annualProductionMW: 6000, annualProductionUnits: 1200, midpoint: 2009, steepness: 0.28,
    manufacturers: [M.siemensGamesa, M.acciona],
  },
  {
    iso: '826', iso3: 'GBR', name: 'Royaume-Uni', region: 'Europe', startYear: 1991,
    cumulativeMW: 31000, cumulativeUnits: 11500, addedMW2025: 2300, addedUnits2025: 350,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2015, steepness: 0.3,
    manufacturers: [],
  },
  {
    iso: '250', iso3: 'FRA', name: 'France', region: 'Europe', startYear: 1996,
    cumulativeMW: 24500, cumulativeUnits: 10200, addedMW2025: 1700, addedUnits2025: 450,
    annualProductionMW: 600, annualProductionUnits: 150, midpoint: 2015, steepness: 0.3,
    manufacturers: [],
  },
  {
    iso: '752', iso3: 'SWE', name: 'Suède', region: 'Europe', startYear: 1991,
    cumulativeMW: 17000, cumulativeUnits: 5600, addedMW2025: 1200, addedUnits2025: 220,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2017, steepness: 0.32,
    manufacturers: [],
  },
  {
    iso: '124', iso3: 'CAN', name: 'Canada', region: 'Amérique du Nord', startYear: 1993,
    cumulativeMW: 17500, cumulativeUnits: 7200, addedMW2025: 1500, addedUnits2025: 300,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2014, steepness: 0.28,
    manufacturers: [],
  },
  {
    iso: '792', iso3: 'TUR', name: 'Turquie', region: 'Europe / Asie', startYear: 1998,
    cumulativeMW: 13000, cumulativeUnits: 4600, addedMW2025: 900, addedUnits2025: 180,
    annualProductionMW: 500, annualProductionUnits: 120, midpoint: 2016, steepness: 0.31,
    manufacturers: [],
  },
  {
    iso: '380', iso3: 'ITA', name: 'Italie', region: 'Europe', startYear: 1996,
    cumulativeMW: 13000, cumulativeUnits: 7500, addedMW2025: 700, addedUnits2025: 180,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2012, steepness: 0.27,
    manufacturers: [],
  },
  {
    iso: '036', iso3: 'AUS', name: 'Australie', region: 'Océanie', startYear: 1997,
    cumulativeMW: 12500, cumulativeUnits: 3300, addedMW2025: 1300, addedUnits2025: 220,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2018, steepness: 0.33,
    manufacturers: [],
  },
  {
    iso: '528', iso3: 'NLD', name: 'Pays-Bas', region: 'Europe', startYear: 1989,
    cumulativeMW: 12000, cumulativeUnits: 3000, addedMW2025: 1100, addedUnits2025: 120,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2018, steepness: 0.34,
    manufacturers: [],
  },
  {
    iso: '616', iso3: 'POL', name: 'Pologne', region: 'Europe', startYear: 2001,
    cumulativeMW: 10000, cumulativeUnits: 3300, addedMW2025: 1000, addedUnits2025: 200,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2017, steepness: 0.32,
    manufacturers: [],
  },
  {
    iso: '208', iso3: 'DNK', name: 'Danemark', region: 'Europe', startYear: 1980,
    cumulativeMW: 7500, cumulativeUnits: 6300, addedMW2025: 300, addedUnits2025: 60,
    annualProductionMW: 18000, annualProductionUnits: 2600, midpoint: 2002, steepness: 0.24,
    manufacturers: [M.vestas],
  },
  {
    iso: '246', iso3: 'FIN', name: 'Finlande', region: 'Europe', startYear: 2000,
    cumulativeMW: 8200, cumulativeUnits: 1700, addedMW2025: 900, addedUnits2025: 120,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2020, steepness: 0.4,
    manufacturers: [],
  },
  {
    iso: '484', iso3: 'MEX', name: 'Mexique', region: 'Amérique du Nord', startYear: 1994,
    cumulativeMW: 7400, cumulativeUnits: 3100, addedMW2025: 300, addedUnits2025: 90,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2016, steepness: 0.32,
    manufacturers: [],
  },
  {
    iso: '620', iso3: 'PRT', name: 'Portugal', region: 'Europe', startYear: 1996,
    cumulativeMW: 5800, cumulativeUnits: 2700, addedMW2025: 200, addedUnits2025: 50,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2009, steepness: 0.3,
    manufacturers: [],
  },
  {
    iso: '056', iso3: 'BEL', name: 'Belgique', region: 'Europe', startYear: 1998,
    cumulativeMW: 6100, cumulativeUnits: 1700, addedMW2025: 350, addedUnits2025: 60,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2016, steepness: 0.33,
    manufacturers: [],
  },
  {
    iso: '300', iso3: 'GRC', name: 'Grèce', region: 'Europe', startYear: 1998,
    cumulativeMW: 5300, cumulativeUnits: 2600, addedMW2025: 250, addedUnits2025: 60,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2015, steepness: 0.3,
    manufacturers: [],
  },
  {
    iso: '578', iso3: 'NOR', name: 'Norvège', region: 'Europe', startYear: 1998,
    cumulativeMW: 5500, cumulativeUnits: 1500, addedMW2025: 150, addedUnits2025: 30,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2019, steepness: 0.38,
    manufacturers: [],
  },
  {
    iso: '372', iso3: 'IRL', name: 'Irlande', region: 'Europe', startYear: 1992,
    cumulativeMW: 4900, cumulativeUnits: 2000, addedMW2025: 250, addedUnits2025: 50,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2014, steepness: 0.29,
    manufacturers: [],
  },
  {
    iso: '704', iso3: 'VNM', name: 'Viêt Nam', region: 'Asie', startYear: 2012,
    cumulativeMW: 4800, cumulativeUnits: 1300, addedMW2025: 500, addedUnits2025: 130,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2021, steepness: 0.5,
    manufacturers: [],
  },
  {
    iso: '152', iso3: 'CHL', name: 'Chili', region: 'Amérique du Sud', startYear: 2007,
    cumulativeMW: 4400, cumulativeUnits: 1400, addedMW2025: 400, addedUnits2025: 100,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2019, steepness: 0.38,
    manufacturers: [],
  },
  {
    iso: '040', iso3: 'AUT', name: 'Autriche', region: 'Europe', startYear: 1994,
    cumulativeMW: 3900, cumulativeUnits: 1400, addedMW2025: 150, addedUnits2025: 30,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2013, steepness: 0.28,
    manufacturers: [],
  },
  {
    iso: '032', iso3: 'ARG', name: 'Argentine', region: 'Amérique du Sud', startYear: 2011,
    cumulativeMW: 3800, cumulativeUnits: 1100, addedMW2025: 300, addedUnits2025: 80,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2019, steepness: 0.42,
    manufacturers: [],
  },
  {
    iso: '710', iso3: 'ZAF', name: 'Afrique du Sud', region: 'Afrique', startYear: 2013,
    cumulativeMW: 3500, cumulativeUnits: 1300, addedMW2025: 350, addedUnits2025: 110,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2019, steepness: 0.42,
    manufacturers: [],
  },
  {
    iso: '642', iso3: 'ROU', name: 'Roumanie', region: 'Europe', startYear: 2009,
    cumulativeMW: 3100, cumulativeUnits: 1100, addedMW2025: 120, addedUnits2025: 30,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2012, steepness: 0.4,
    manufacturers: [],
  },
  {
    iso: '158', iso3: 'TWN', name: 'Taïwan', region: 'Asie', startYear: 2002,
    cumulativeMW: 2900, cumulativeUnits: 600, addedMW2025: 500, addedUnits2025: 50,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2021, steepness: 0.5,
    manufacturers: [],
  },
  {
    iso: '643', iso3: 'RUS', name: 'Russie', region: 'Europe / Asie', startYear: 2002,
    cumulativeMW: 2500, cumulativeUnits: 900, addedMW2025: 100, addedUnits2025: 25,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2019, steepness: 0.45,
    manufacturers: [],
  },
  {
    iso: '410', iso3: 'KOR', name: 'Corée du Sud', region: 'Asie', startYear: 2003,
    cumulativeMW: 2100, cumulativeUnits: 700, addedMW2025: 200, addedUnits2025: 30,
    annualProductionMW: 300, annualProductionUnits: 60, midpoint: 2018, steepness: 0.35,
    manufacturers: [],
  },
  {
    iso: '504', iso3: 'MAR', name: 'Maroc', region: 'Afrique', startYear: 2000,
    cumulativeMW: 1900, cumulativeUnits: 800, addedMW2025: 150, addedUnits2025: 40,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2016, steepness: 0.34,
    manufacturers: [],
  },
  {
    iso: '586', iso3: 'PAK', name: 'Pakistan', region: 'Asie', startYear: 2012,
    cumulativeMW: 1850, cumulativeUnits: 800, addedMW2025: 120, addedUnits2025: 50,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2018, steepness: 0.4,
    manufacturers: [],
  },
  {
    iso: '804', iso3: 'UKR', name: 'Ukraine', region: 'Europe', startYear: 2011,
    cumulativeMW: 1700, cumulativeUnits: 600, addedMW2025: 80, addedUnits2025: 20,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2018, steepness: 0.4,
    manufacturers: [],
  },
  {
    iso: '818', iso3: 'EGY', name: 'Égypte', region: 'Afrique', startYear: 2001,
    cumulativeMW: 1900, cumulativeUnits: 1000, addedMW2025: 250, addedUnits2025: 70,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2018, steepness: 0.36,
    manufacturers: [],
  },
  {
    iso: '764', iso3: 'THA', name: 'Thaïlande', region: 'Asie', startYear: 2009,
    cumulativeMW: 1550, cumulativeUnits: 600, addedMW2025: 60, addedUnits2025: 20,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2017, steepness: 0.42,
    manufacturers: [],
  },
  {
    iso: '392', iso3: 'JPN', name: 'Japon', region: 'Asie', startYear: 1995,
    cumulativeMW: 5200, cumulativeUnits: 2600, addedMW2025: 300, addedUnits2025: 60,
    annualProductionMW: 400, annualProductionUnits: 80, midpoint: 2015, steepness: 0.3,
    manufacturers: [],
  },
  {
    iso: '554', iso3: 'NZL', name: 'Nouvelle-Zélande', region: 'Océanie', startYear: 1997,
    cumulativeMW: 1100, cumulativeUnits: 400, addedMW2025: 100, addedUnits2025: 20,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2010, steepness: 0.3,
    manufacturers: [],
  },
  {
    iso: '398', iso3: 'KAZ', name: 'Kazakhstan', region: 'Asie', startYear: 2011,
    cumulativeMW: 1100, cumulativeUnits: 400, addedMW2025: 150, addedUnits2025: 50,
    annualProductionMW: 0, annualProductionUnits: 0, midpoint: 2020, steepness: 0.46,
    manufacturers: [],
  },
]

// ──────────────────────────────────────────────────────────────────────────
// Génération des séries historiques (sigmoïde normalisée)
// ──────────────────────────────────────────────────────────────────────────
export const END_YEAR = 2025
export const GLOBAL_START_YEAR = 1980

function logistic(t: number, midpoint: number, k: number): number {
  return 1 / (1 + Math.exp(-k * (t - midpoint)))
}

function buildHistory(a: CountryAnchor): HistoryPoint[] {
  const k = a.steepness ?? 0.3
  const midpoint = a.midpoint ?? a.startYear + 0.62 * (END_YEAR - a.startYear)
  const fStart = logistic(a.startYear, midpoint, k)
  const fEnd = logistic(END_YEAR, midpoint, k)
  const span = fEnd - fStart || 1
  const points: HistoryPoint[] = []
  for (let year = GLOBAL_START_YEAR; year <= END_YEAR; year++) {
    if (year < a.startYear) {
      points.push({ year, mw: 0, units: 0 })
      continue
    }
    const norm = (logistic(year, midpoint, k) - fStart) / span
    points.push({
      year,
      mw: Math.round(a.cumulativeMW * norm),
      units: Math.round(a.cumulativeUnits * norm),
    })
  }
  return points
}

export const COUNTRIES: CountrySeries[] = COUNTRY_ANCHORS.map((a) => ({
  ...a,
  history: buildHistory(a),
})).sort((x, y) => y.cumulativeMW - x.cumulativeMW)

export const COUNTRY_BY_ISO: Record<string, CountrySeries> = Object.fromEntries(
  COUNTRIES.map((c) => [c.iso, c]),
)

// Quelques pays du topojson portent l'id "-99" (France/Norvège selon Natural Earth) :
// on ajoute un repli par nom pour fiabiliser le join.
export const COUNTRY_BY_NAME: Record<string, CountrySeries> = Object.fromEntries(
  COUNTRIES.flatMap((c) => [
    [c.name.toLowerCase(), c],
    [c.iso3.toLowerCase(), c],
  ]),
)

// ──────────────────────────────────────────────────────────────────────────
// Agrégats mondiaux
// ──────────────────────────────────────────────────────────────────────────
export const WORLD_HISTORY: HistoryPoint[] = (() => {
  const acc: HistoryPoint[] = []
  for (let year = GLOBAL_START_YEAR; year <= END_YEAR; year++) {
    let mw = 0
    let units = 0
    for (const c of COUNTRIES) {
      const p = c.history.find((h) => h.year === year)
      if (p) {
        mw += p.mw
        units += p.units
      }
    }
    acc.push({ year, mw, units })
  }
  return acc
})()

export const WORLD_TOTALS = {
  cumulativeMW: COUNTRIES.reduce((s, c) => s + c.cumulativeMW, 0),
  cumulativeUnits: COUNTRIES.reduce((s, c) => s + c.cumulativeUnits, 0),
  addedMW2025: COUNTRIES.reduce((s, c) => s + c.addedMW2025, 0),
  productionMW: COUNTRIES.reduce((s, c) => s + c.annualProductionMW, 0),
  countriesTracked: COUNTRIES.length,
}

export const PRODUCERS: CountrySeries[] = COUNTRIES.filter(
  (c) => c.manufacturers.length > 0,
).sort((a, b) => b.annualProductionMW - a.annualProductionMW)

// Échelles pour les choroplèthes
export const MAX_CUMULATIVE_MW = Math.max(...COUNTRIES.map((c) => c.cumulativeMW))
export const MAX_PRODUCTION_MW = Math.max(...COUNTRIES.map((c) => c.annualProductionMW))

export function fmtNumber(n: number): string {
  return new Intl.NumberFormat('fr-FR').format(Math.round(n))
}

export function fmtMW(mw: number): string {
  if (mw >= 1000) return `${(mw / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} GW`
  return `${fmtNumber(mw)} MW`
}
