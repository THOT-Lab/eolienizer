// Données Belgique (onglet 5). Acteurs, parcs et barrières.
// Coordonnées et capacités = ordres de grandeur réalistes (sources publiques, approx.).

export interface Actor {
  name: string
  role: string
  website: string
}

export interface ActorGroup {
  category: string
  description: string
  actors: Actor[]
}

export interface WindSite {
  name: string
  lat: number
  lon: number
  type: 'offshore' | 'onshore'
  capacityMW: number
  turbines: number
  operator: string
  region: string
  commissioned?: number
}

export interface Barrier {
  title: string
  severity: 'Élevée' | 'Moyenne' | 'Variable'
  body: string
}

export const BE_STATS = {
  totalMW: 6100,
  offshoreMW: 2260,
  onshoreMW: 3840,
  offshoreTurbines: 399,
  onshoreTurbines: 1300,
  offshoreFarms: 8,
  added2025MW: 350,
  shareElectricity: '≈ 19 %',
  futureZoneMW: 3500, // Princess Elisabeth Zone
}

export const BE_ACTOR_GROUPS: ActorGroup[] = [
  {
    category: 'Développeurs & exploitants — onshore',
    description: 'Les principaux producteurs qui développent et exploitent les parcs terrestres.',
    actors: [
      { name: 'ENGIE (Electrabel)', role: 'Producteur historique, parcs onshore', website: 'https://www.engie.be' },
      { name: 'Luminus (EDF)', role: 'Premier exploitant onshore privé', website: 'https://www.luminus.be' },
      { name: 'Eneco Belgium', role: 'Producteur & fournisseur vert', website: 'https://www.eneco.be' },
      { name: 'Aspiravi', role: 'Développeur onshore flamand', website: 'https://www.aspiravi.be' },
      { name: 'Elicio', role: 'Développeur onshore & offshore (ex-Electrawinds)', website: 'https://www.elicio.be' },
      { name: 'Storm', role: 'Développeur de parcs citoyens', website: 'https://www.storm.be' },
      { name: 'EDF Renewables Belgium', role: 'Développement renouvelable', website: 'https://www.edf-re.be' },
      { name: 'Eoly Energy (Colruyt)', role: 'Énergie verte du groupe Colruyt', website: 'https://www.eoly.be' },
    ],
  },
  {
    category: 'Offshore — mer du Nord',
    description: 'Concessions de la première zone (≈ 2,26 GW, 8 parcs) et consortiums.',
    actors: [
      { name: 'C-Power (Thornton Bank)', role: 'Premier parc belge, 325 MW', website: 'https://www.c-power.be' },
      { name: 'Norther', role: '370 MW au large de Zeebruges', website: 'https://www.norther.be' },
      { name: 'Rentel', role: '309 MW', website: 'https://www.rentel.be' },
      { name: 'SeaMade (Mermaid + Seastar)', role: '487 MW', website: 'https://www.seamade.be' },
      { name: 'Parkwind (JERA Nex)', role: 'Opérateur Belwind/Northwind/Nobelwind', website: 'https://www.parkwind.eu' },
      { name: 'Otary', role: 'Consortium offshore belge', website: 'https://www.otary.be' },
    ],
  },
  {
    category: 'Constructeurs & technologie',
    description: 'OEM présents sur le marché belge et acteurs du raccordement.',
    actors: [
      { name: 'Vestas', role: 'Turbines onshore & offshore', website: 'https://www.vestas.com' },
      { name: 'Siemens Gamesa', role: 'Turbines offshore (mer du Nord)', website: 'https://www.siemensgamesa.com' },
      { name: 'GE Vernova', role: 'Turbines onshore & Haliade-X', website: 'https://www.gevernova.com' },
      { name: 'Elia', role: 'Gestionnaire du réseau de transport (raccordement, MOG)', website: 'https://www.elia.be' },
      { name: 'Jan De Nul', role: 'Installation offshore (navires)', website: 'https://www.jandenul.com' },
      { name: 'DEME', role: 'Ingénierie & installation offshore', website: 'https://www.deme-group.com' },
    ],
  },
  {
    category: 'Fédérations & coopératives',
    description: 'Représentation sectorielle et énergie citoyenne.',
    actors: [
      { name: 'ODE (Vlaanderen)', role: 'Fédération renouvelable flamande', website: 'https://www.ode.be' },
      { name: 'EDORA (Wallonie/Bruxelles)', role: 'Fédération des énergies renouvelables', website: 'https://www.edora.be' },
      { name: 'Belgian Offshore Platform', role: 'Fédération offshore', website: 'https://www.belgianoffshoreplatform.be' },
      { name: 'Ecopower', role: 'Coopérative citoyenne (REScoop)', website: 'https://www.ecopower.be' },
      { name: 'REScoop.be', role: 'Fédération des coopératives d’énergie', website: 'https://www.rescoop.be' },
    ],
  },
  {
    category: 'Régulateurs & institutions',
    description: 'Cadre réglementaire fédéral et régional (compétences partagées).',
    actors: [
      { name: 'CREG', role: 'Régulateur fédéral de l’énergie', website: 'https://www.creg.be' },
      { name: 'VREG', role: 'Régulateur flamand', website: 'https://www.vreg.be' },
      { name: 'CWaPE', role: 'Régulateur wallon', website: 'https://www.cwape.be' },
      { name: 'BRUGEL', role: 'Régulateur bruxellois', website: 'https://www.brugel.brussels' },
      { name: 'SPF Économie', role: 'Concessions domaniales en mer', website: 'https://economie.fgov.be' },
    ],
  },
  {
    category: 'Recherche & innovation',
    description: 'R&D, essais et formation pour la filière éolienne.',
    actors: [
      { name: 'OWI-Lab', role: 'Tests & monitoring offshore', website: 'https://www.owi-lab.be' },
      { name: 'Sirris', role: 'Centre technologique de l’industrie', website: 'https://www.sirris.be' },
      { name: 'KU Leuven', role: 'Recherche éolienne & réseaux', website: 'https://www.kuleuven.be' },
      { name: 'UGent', role: 'Génie offshore & matériaux', website: 'https://www.ugent.be' },
      { name: 'ULiège', role: 'Énergie & aérodynamique', website: 'https://www.uliege.be' },
    ],
  },
]

export const BE_SITES: WindSite[] = [
  // ── Offshore (1ère zone, mer du Nord) ──
  { name: 'C-Power (Thornton Bank)', lat: 51.55, lon: 2.93, type: 'offshore', capacityMW: 325, turbines: 54, operator: 'C-Power', region: 'Mer du Nord', commissioned: 2013 },
  { name: 'Norther', lat: 51.53, lon: 2.97, type: 'offshore', capacityMW: 370, turbines: 44, operator: 'Norther', region: 'Mer du Nord', commissioned: 2019 },
  { name: 'Rentel', lat: 51.58, lon: 2.88, type: 'offshore', capacityMW: 309, turbines: 42, operator: 'Rentel', region: 'Mer du Nord', commissioned: 2018 },
  { name: 'Northwester 2', lat: 51.66, lon: 2.78, type: 'offshore', capacityMW: 219, turbines: 23, operator: 'Parkwind', region: 'Mer du Nord', commissioned: 2020 },
  { name: 'Belwind', lat: 51.67, lon: 2.80, type: 'offshore', capacityMW: 171, turbines: 56, operator: 'Parkwind', region: 'Mer du Nord', commissioned: 2010 },
  { name: 'Nobelwind', lat: 51.66, lon: 2.82, type: 'offshore', capacityMW: 165, turbines: 50, operator: 'Parkwind', region: 'Mer du Nord', commissioned: 2017 },
  { name: 'Northwind', lat: 51.62, lon: 2.90, type: 'offshore', capacityMW: 216, turbines: 72, operator: 'Parkwind', region: 'Mer du Nord', commissioned: 2014 },
  { name: 'SeaMade (Mermaid/Seastar)', lat: 51.69, lon: 2.84, type: 'offshore', capacityMW: 487, turbines: 58, operator: 'SeaMade', region: 'Mer du Nord', commissioned: 2020 },

  // ── Onshore (sélection représentative) ──
  { name: 'Estinnes (E-126)', lat: 50.43, lon: 4.13, type: 'onshore', capacityMW: 81, turbines: 11, operator: 'WindVision', region: 'Hainaut', commissioned: 2010 },
  { name: 'Port de Gand — cluster', lat: 51.13, lon: 3.78, type: 'onshore', capacityMW: 110, turbines: 35, operator: 'Multi-opérateurs', region: 'Flandre orientale' },
  { name: 'Port d’Anvers — cluster', lat: 51.30, lon: 4.32, type: 'onshore', capacityMW: 140, turbines: 45, operator: 'Multi-opérateurs', region: 'Anvers' },
  { name: 'Zeebruges (port)', lat: 51.33, lon: 3.20, type: 'onshore', capacityMW: 60, turbines: 25, operator: 'Multi-opérateurs', region: 'Flandre occidentale' },
  { name: 'Lommel / Maasland', lat: 51.23, lon: 5.31, type: 'onshore', capacityMW: 55, turbines: 16, operator: 'Aspiravi', region: 'Limbourg' },
  { name: 'Tournai — Frasnes', lat: 50.66, lon: 3.60, type: 'onshore', capacityMW: 45, turbines: 14, operator: 'Luminus', region: 'Hainaut' },
  { name: 'Perwez', lat: 50.62, lon: 4.81, type: 'onshore', capacityMW: 24, turbines: 8, operator: 'ENGIE', region: 'Brabant wallon', commissioned: 2012 },
  { name: 'Villers-le-Bouillet', lat: 50.57, lon: 5.26, type: 'onshore', capacityMW: 30, turbines: 9, operator: 'EDF Luminus', region: 'Liège' },
  { name: 'Saint-Vith / Recht', lat: 50.32, lon: 6.10, type: 'onshore', capacityMW: 36, turbines: 12, operator: 'Cantons de l’Est', region: 'Liège (Cantons de l’Est)' },
  { name: 'Tienen — Landen', lat: 50.78, lon: 5.00, type: 'onshore', capacityMW: 28, turbines: 9, operator: 'Eneco', region: 'Brabant flamand' },
  { name: 'Gembloux — Sombreffe', lat: 50.52, lon: 4.62, type: 'onshore', capacityMW: 32, turbines: 10, operator: 'Storm', region: 'Namur' },
  { name: 'Houyet / Ardenne', lat: 50.18, lon: 5.00, type: 'onshore', capacityMW: 26, turbines: 8, operator: 'Multi-opérateurs', region: 'Namur' },
]

export const BE_BARRIERS: { group: string; items: Barrier[] }[] = [
  {
    group: 'Barrières légales & réglementaires',
    items: [
      {
        title: 'Compétences fragmentées (fédéral / régions)',
        severity: 'Élevée',
        body: "L'offshore relève du fédéral (concessions domaniales, SPF Économie, CREG) tandis que l'onshore dépend des régions (Flandre, Wallonie, Bruxelles), chacune avec ses procédures de permis, cadres de référence et régulateurs (VREG, CWaPE, BRUGEL). Cette superposition allonge et complexifie les autorisations.",
      },
      {
        title: 'Radars Défense & aviation',
        severity: 'Élevée',
        body: "Les radars militaires et de Skeyes (contrôle aérien) et les zones de servitude aéronautique (notamment autour de Brussels Airport et des bases) bloquent ou limitent de nombreux projets. La résolution des conflits radar est l'un des freins onshore les plus cités en Belgique.",
      },
      {
        title: 'Délais & recours (permis unique)',
        severity: 'Élevée',
        body: "L'obtention du permis (omgevingsvergunning en Flandre, permis unique en Wallonie) prend souvent 3 à 7 ans avec études d'incidences, enquêtes publiques et recours fréquents au Conseil d'État / Conseil pour les contestations des permis (RvVb).",
      },
      {
        title: 'Normes de bruit, ombre & distances',
        severity: 'Moyenne',
        body: "Limites de bruit, règles d'ombre portée (heures de battement d'ombre) et distances aux habitations diffèrent entre régions et restreignent les zones implantables dans un pays très densément bâti.",
      },
    ],
  },
  {
    group: 'Barrières sociales & d’acceptabilité',
    items: [
      {
        title: 'Densité de population & paysage',
        severity: 'Élevée',
        body: "La Belgique est l'un des pays les plus densément peuplés d'Europe : trouver des sites éloignés des habitations est intrinsèquement difficile. La protection du paysage et du patrimoine est un motif récurrent d'opposition.",
      },
      {
        title: 'Opposition locale (NIMBY) & recours citoyens',
        severity: 'Moyenne',
        body: "Comités de riverains, crainte du bruit/de l'ombre et impact sur la valeur immobilière nourrissent des recours. La participation citoyenne (coopératives type Ecopower, Storm) améliore nettement l'acceptabilité quand elle est proposée tôt.",
      },
      {
        title: 'Santé & infrasons (perception)',
        severity: 'Variable',
        body: "Les inquiétudes sur les infrasons et la santé, bien que non démontrées par les études, alimentent l'opposition et la judiciarisation des projets.",
      },
    ],
  },
  {
    group: 'Barrières techniques & réseau',
    items: [
      {
        title: 'Congestion & raccordement réseau',
        severity: 'Élevée',
        body: "Le réseau (Elia + GRD) doit absorber l'intermittence et la production offshore concentrée. Le Modular Offshore Grid (MOG) et le futur îlot énergétique (Princess Elisabeth) sont des réponses, mais le renforcement onshore reste un goulet d'étranglement.",
      },
      {
        title: 'Espace maritime limité',
        severity: 'Élevée',
        body: "La zone économique exclusive belge est petite et partagée (navigation, pêche, Natura 2000, défense). La 1ère zone (2,26 GW) est saturée ; la croissance dépend de la Princess Elisabeth Zone (+3,5 GW) et d'interconnexions.",
      },
      {
        title: 'Repowering & fin de vie',
        severity: 'Moyenne',
        body: "Remplacer les anciennes turbines par des machines plus puissantes (repowering) se heurte aux mêmes contraintes de permis ; le recyclage des pales composites reste un défi industriel.",
      },
    ],
  },
]
