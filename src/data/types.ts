// Types partagés pour la couche de données Eolienizer.

export interface Manufacturer {
  name: string
  /** Segment principal : onshore, offshore ou les deux */
  segment: 'onshore' | 'offshore' | 'both'
  /** Modèle(s) phare(s) */
  flagship: string
  website: string
  /** Couleur de marque pour la vignette générée */
  color: string
  blurb: string
}

export interface CountryAnchor {
  /** Code ISO 3166-1 numérique (chaîne) — correspond à l'id du topojson */
  iso: string
  iso3: string
  name: string
  region: string
  /** Année de mise en service de la première éolienne commerciale */
  startYear: number
  /** Capacité éolienne cumulée installée fin 2025 (MW) — approx. */
  cumulativeMW: number
  /** Nombre d'éoliennes installées fin 2025 — approx. */
  cumulativeUnits: number
  /** Ajout net 2025 (MW) */
  addedMW2025: number
  /** Ajout net 2025 (unités) */
  addedUnits2025: number
  /** Capacité fabriquée / an par les constructeurs nationaux (MW) — approx. */
  annualProductionMW: number
  /** Éoliennes fabriquées / an par les constructeurs nationaux — approx. */
  annualProductionUnits: number
  /** Constructeurs établis dans le pays (pour l'onglet Production) */
  manufacturers: Manufacturer[]
  /** Année d'inflexion de la croissance (sigmoïde) — optionnel */
  midpoint?: number
  /** Pente de la sigmoïde — optionnel */
  steepness?: number
}

export interface HistoryPoint {
  year: number
  mw: number
  units: number
}

export interface CountrySeries extends CountryAnchor {
  history: HistoryPoint[]
}
