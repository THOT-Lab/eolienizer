// Types d'éoliennes + caractéristiques physiques et énergétiques (onglet Technologie).
// Valeurs typiques / ordres de grandeur représentatifs du marché 2024-2025.

export interface SpecRow {
  label: string
  value: string
  /** part 0..1 utilisée pour une mini-barre comparative (puissance relative) */
  bar?: number
}

export interface TurbineType {
  id: string
  name: string
  family: 'HAWT' | 'VAWT' | 'Autre'
  axis: 'Horizontal' | 'Vertical'
  tagline: string
  description: string
  /** identifiant du schéma SVG à afficher */
  diagram: 'hawt-onshore' | 'hawt-offshore' | 'floating' | 'darrieus' | 'savonius' | 'small'
  accent: string
  physical: SpecRow[]
  energy: SpecRow[]
  pros: string[]
  cons: string[]
  useCase: string
}

export const TURBINE_TYPES: TurbineType[] = [
  {
    id: 'hawt-onshore',
    name: 'HAWT — Éolienne terrestre à axe horizontal',
    family: 'HAWT',
    axis: 'Horizontal',
    tagline: 'Le cheval de bataille du parc mondial (≈ 95 % des installations)',
    diagram: 'hawt-onshore',
    accent: '#22d3ee',
    description:
      "Trois pales, rotor face au vent (upwind), nacelle orientable par un système de lacet (yaw). C'est la configuration largement dominante à terre : maturité industrielle, coût du MWh le plus bas, hauteurs de moyeu de 80 à 160 m pour capter des vents plus réguliers.",
    physical: [
      { label: 'Puissance unitaire', value: '3 – 7 MW', bar: 0.45 },
      { label: 'Diamètre de rotor', value: '120 – 175 m' },
      { label: 'Longueur de pale', value: '60 – 90 m' },
      { label: 'Hauteur de moyeu', value: '90 – 160 m' },
      { label: 'Hauteur totale (bout de pale)', value: '150 – 250 m' },
      { label: 'Masse de la nacelle', value: '70 – 350 t' },
      { label: 'Vitesse de rotation', value: '5 – 16 tr/min' },
    ],
    energy: [
      { label: 'Vitesse de démarrage (cut-in)', value: '3 m/s' },
      { label: 'Vitesse nominale', value: '11 – 13 m/s' },
      { label: 'Vitesse d’arrêt (cut-out)', value: '25 m/s' },
      { label: 'Facteur de charge', value: '25 – 40 %', bar: 0.35 },
      { label: 'Production annuelle (5 MW)', value: '≈ 12 – 16 GWh/an' },
      { label: 'Foyers alimentés', value: '≈ 4 000 – 5 000' },
    ],
    pros: ['Coût du MWh le plus bas', 'Technologie très mature', 'Maintenance bien maîtrisée'],
    cons: ['Acceptabilité paysagère', 'Bruit & ombre portée', 'Contraintes de transport des pales'],
    useCase: 'Parcs terrestres, plaines et plateaux ventés, repowering de sites existants.',
  },
  {
    id: 'hawt-offshore',
    name: 'HAWT — Éolienne offshore posée',
    family: 'HAWT',
    axis: 'Horizontal',
    tagline: 'Les plus grandes machines au monde, fondées sur le fond marin',
    diagram: 'hawt-offshore',
    accent: '#38bdf8',
    description:
      "Mêmes principes que l'onshore mais à une autre échelle. Fondation monopieu, jacket ou gravitaire posée jusqu'à ~60 m de profondeur. Les vents marins, plus forts et plus stables, autorisent des facteurs de charge très élevés et des turbines de 14 à 20 MW.",
    physical: [
      { label: 'Puissance unitaire', value: '8 – 16 MW', bar: 0.9 },
      { label: 'Diamètre de rotor', value: '200 – 260 m' },
      { label: 'Longueur de pale', value: '100 – 128 m' },
      { label: 'Hauteur de moyeu', value: '130 – 160 m' },
      { label: 'Hauteur totale', value: '250 – 290 m' },
      { label: 'Masse (turbine + tour)', value: '1 000 – 2 500 t' },
      { label: 'Profondeur d’eau (posé)', value: '< 60 m' },
    ],
    energy: [
      { label: 'Vitesse de démarrage', value: '3 – 4 m/s' },
      { label: 'Vitesse nominale', value: '11 – 12 m/s' },
      { label: 'Vitesse d’arrêt', value: '30 m/s' },
      { label: 'Facteur de charge', value: '45 – 60 %', bar: 0.6 },
      { label: 'Production annuelle (15 MW)', value: '≈ 65 – 80 GWh/an' },
      { label: 'Foyers alimentés', value: '≈ 20 000' },
    ],
    pros: ['Vent fort et régulier', 'Très haut facteur de charge', 'Effet visuel éloigné des côtes'],
    cons: ['CAPEX élevé', 'Installation & maintenance en mer', 'Raccordement sous-marin coûteux'],
    useCase: 'Mer du Nord, Baltique, façades maritimes peu profondes à fort gisement de vent.',
  },
  {
    id: 'floating',
    name: 'Éolienne offshore flottante',
    family: 'HAWT',
    axis: 'Horizontal',
    tagline: 'Pour les grands fonds (> 60 m) — la nouvelle frontière',
    diagram: 'floating',
    accent: '#2dd4bf',
    description:
      "Une turbine HAWT classique montée sur un flotteur ancré (spar, semi-submersible ou TLP). Débloque les zones de grande profondeur (Méditerranée, Atlantique, Japon, côte ouest US) inaccessibles aux fondations posées.",
    physical: [
      { label: 'Puissance unitaire', value: '8 – 15 MW', bar: 0.8 },
      { label: 'Diamètre de rotor', value: '180 – 240 m' },
      { label: 'Type de flotteur', value: 'Spar · Semi-sub · TLP' },
      { label: 'Profondeur d’eau', value: '60 – 1 000 m' },
      { label: 'Ancrage', value: '3 – 6 lignes caténaires' },
      { label: 'Tirant d’eau (spar)', value: '70 – 120 m' },
    ],
    energy: [
      { label: 'Vitesse nominale', value: '11 – 12 m/s' },
      { label: 'Facteur de charge', value: '45 – 58 %', bar: 0.55 },
      { label: 'Production annuelle (12 MW)', value: '≈ 50 – 60 GWh/an' },
      { label: 'Maturité', value: 'Pré-commerciale' },
      { label: 'Foyers alimentés', value: '≈ 15 000' },
    ],
    pros: ['Accès aux grands fonds', 'Assemblage à quai possible', 'Gisement de vent immense'],
    cons: ['Coût encore élevé', 'Dynamique du flotteur complexe', 'Filière en industrialisation'],
    useCase: 'Méditerranée, Atlantique profond, Japon, Californie, mer Celtique.',
  },
  {
    id: 'darrieus',
    name: 'VAWT — Darrieus (axe vertical)',
    family: 'VAWT',
    axis: 'Vertical',
    tagline: 'Pales courbes en « batteur à œufs », portance aérodynamique',
    diagram: 'darrieus',
    accent: '#a78bfa',
    description:
      "Axe vertical : insensible à la direction du vent, génératrice au sol. Le rotor Darrieus exploite la portance. Niche : sites turbulents, milieu urbain/industriel, projets de recherche. Rendement inférieur aux HAWT mais pas de système d'orientation.",
    physical: [
      { label: 'Puissance unitaire', value: '1 kW – 1 MW', bar: 0.12 },
      { label: 'Hauteur de rotor', value: '3 – 60 m' },
      { label: 'Diamètre', value: '2 – 30 m' },
      { label: 'Génératrice', value: 'Au sol (maintenance aisée)' },
      { label: 'Orientation', value: 'Aucune (omnidirectionnel)' },
      { label: 'Vitesse de rotation', value: 'Élevée (TSR 4-6)' },
    ],
    energy: [
      { label: 'Vitesse de démarrage', value: '4 – 5 m/s' },
      { label: 'Facteur de charge', value: '15 – 25 %', bar: 0.2 },
      { label: 'Coefficient de puissance Cp', value: '0,30 – 0,40' },
      { label: 'Production', value: 'Faible à modérée' },
      { label: 'Couple de démarrage', value: 'Faible (auto-démarrage difficile)' },
    ],
    pros: ['Omnidirectionnel', 'Génératrice au sol', 'Compact en emprise'],
    cons: ['Rendement plus faible', 'Fatigue cyclique des pales', 'Auto-démarrage limité'],
    useCase: 'Sites urbains/turbulents, recherche, microgrids, applications de niche.',
  },
  {
    id: 'savonius',
    name: 'VAWT — Savonius (axe vertical)',
    family: 'VAWT',
    axis: 'Vertical',
    tagline: 'Rotor à traînée en demi-cylindres, robuste et silencieux',
    diagram: 'savonius',
    accent: '#f0abfc',
    description:
      "Rotor à traînée (drag) en forme de S. Démarre à très faible vitesse de vent, fort couple, très silencieux et robuste, mais rendement faible. Utilisé pour le petit éolien, l'autonomie (capteurs, signalisation) et souvent combiné à un Darrieus.",
    physical: [
      { label: 'Puissance unitaire', value: '50 W – 5 kW', bar: 0.05 },
      { label: 'Hauteur', value: '1 – 8 m' },
      { label: 'Diamètre', value: '0,5 – 3 m' },
      { label: 'Couple de démarrage', value: 'Très élevé' },
      { label: 'Orientation', value: 'Aucune' },
    ],
    energy: [
      { label: 'Vitesse de démarrage', value: '2 – 3 m/s' },
      { label: 'Coefficient de puissance Cp', value: '0,15 – 0,25' },
      { label: 'Facteur de charge', value: '10 – 20 %', bar: 0.12 },
      { label: 'Niveau sonore', value: 'Très faible' },
    ],
    pros: ['Démarre par vent faible', 'Silencieux & robuste', 'Coût faible'],
    cons: ['Rendement très faible', 'Faible puissance', 'Encombrant par kW'],
    useCase: 'Petit éolien, alimentation de capteurs, signalisation, sites isolés.',
  },
  {
    id: 'small',
    name: 'Petit éolien domestique (HAWT)',
    family: 'HAWT',
    axis: 'Horizontal',
    tagline: 'Autoconsommation, sites isolés, hybridation solaire',
    diagram: 'small',
    accent: '#fbbf24',
    description:
      "Petites turbines à axe horizontal (gouvernail de queue pour l'orientation passive). Destinées à l'autoconsommation résidentielle/agricole ou aux sites hors réseau, souvent couplées à des batteries et au photovoltaïque.",
    physical: [
      { label: 'Puissance unitaire', value: '0,4 – 20 kW', bar: 0.08 },
      { label: 'Diamètre de rotor', value: '1 – 10 m' },
      { label: 'Hauteur de mât', value: '6 – 24 m' },
      { label: 'Orientation', value: 'Gouvernail de queue (passive)' },
      { label: 'Masse', value: '20 – 600 kg' },
    ],
    energy: [
      { label: 'Vitesse de démarrage', value: '2,5 – 3,5 m/s' },
      { label: 'Vitesse nominale', value: '10 – 12 m/s' },
      { label: 'Facteur de charge', value: '15 – 25 %', bar: 0.2 },
      { label: 'Production (5 kW)', value: '≈ 6 – 10 MWh/an' },
      { label: 'Usage', value: 'Autoconsommation' },
    ],
    pros: ['Autonomie locale', 'Couplage solaire + batteries', 'Petite emprise'],
    cons: ['Rentabilité dépendante du vent local', 'Vents perturbés en zone bâtie', 'Coût/kW élevé'],
    useCase: 'Habitat rural, exploitations agricoles, refuges, télécoms hors réseau.',
  },
]

// Repères pédagogiques (encadré « comment ça marche »)
export const PHYSICS_FACTS = [
  {
    title: 'Loi du cube',
    formula: 'P = ½ · ρ · A · v³ · Cp',
    text: "La puissance varie avec le cube de la vitesse du vent : doubler le vent ⇒ ×8 la puissance disponible. D'où l'intérêt des mâts hauts.",
  },
  {
    title: 'Limite de Betz',
    formula: 'Cp,max = 16/27 ≈ 0,593',
    text: "Aucune éolienne ne peut extraire plus de 59,3 % de l'énergie cinétique du vent. Les meilleures HAWT atteignent Cp ≈ 0,45–0,50.",
  },
  {
    title: 'Surface balayée',
    formula: 'A = π · R²',
    text: "L'énergie captée croît avec le carré du rayon : +10 % de longueur de pale ⇒ +21 % de surface balayée.",
  },
  {
    title: 'Facteur de charge',
    formula: 'FC = E_réelle / (P · 8760 h)',
    text: 'Rapport entre production réelle et production théorique à pleine puissance toute l’année. Onshore ≈ 25–40 %, offshore ≈ 45–60 %.',
  },
]
