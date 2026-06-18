// Données Brabant (onglet 6). Couvre l'ancienne province de Brabant aujourd'hui scindée
// en Brabant wallon, Brabant flamand et Région de Bruxelles-Capitale.
// Coordonnées et capacités = ordres de grandeur réalistes (approx.).

import type { ActorGroup, Barrier, WindSite } from './belgium'

export const BR_STATS = {
  totalMW: 210,
  turbines: 70,
  parks: 14,
  added2025MW: 18,
  shareElectricity: '≈ 6 %',
  population: '≈ 2,4 M (BW + BF + Bruxelles)',
}

export const BR_INTRO =
  "Au cœur de la Belgique, autour de Bruxelles, l'ancienne province de Brabant (scindée en 1995 en Brabant wallon, Brabant flamand et Région de Bruxelles-Capitale) est un territoire dense, urbanisé et fortement contraint par l'aéroport de Bruxelles et ses servitudes. Le développement éolien y est plus lent qu'en Flandre côtière ou dans le Hainaut, mais des parcs structurants existent le long des grands axes (E411, E40, E19) et sur les plateaux agricoles du Brabant wallon.";

export const BR_ACTOR_GROUPS: ActorGroup[] = [
  {
    category: 'Développeurs actifs en Brabant',
    description: 'Opérateurs développant ou exploitant des parcs dans les deux Brabant.',
    actors: [
      { name: 'ENGIE (Electrabel)', role: 'Parcs onshore (Perwez, Walhain…)', website: 'https://www.engie.be' },
      { name: 'Luminus (EDF)', role: 'Exploitant onshore', website: 'https://www.luminus.be' },
      { name: 'Eneco Belgium', role: 'Développement Brabant flamand', website: 'https://www.eneco.be' },
      { name: 'Aspiravi', role: 'Développeur flamand', website: 'https://www.aspiravi.be' },
      { name: 'Storm', role: 'Parcs citoyens (axes autoroutiers)', website: 'https://www.storm.be' },
      { name: 'Eoly Energy (Colruyt)', role: 'Sites logistiques & agricoles', website: 'https://www.eoly.be' },
    ],
  },
  {
    category: 'Coopératives citoyennes',
    description: 'Énergie partagée — clé de l’acceptabilité locale en Brabant.',
    actors: [
      { name: 'Ecopower', role: 'Coopérative citoyenne (REScoop)', website: 'https://www.ecopower.be' },
      { name: 'Énergie 2030 / Courant d’Air', role: 'Coopératives wallonnes', website: 'https://www.rescoop.be' },
      { name: 'Champs d’énergie', role: 'Projets participatifs Brabant wallon', website: 'https://www.rescoop.be' },
    ],
  },
  {
    category: 'Institutions & cadre régional',
    description: 'Autorités compétentes pour les permis et le réseau en Brabant.',
    actors: [
      { name: 'SPW Énergie (Wallonie)', role: 'Cadre de référence éolien wallon', website: 'https://energie.wallonie.be' },
      { name: 'CWaPE', role: 'Régulateur wallon', website: 'https://www.cwape.be' },
      { name: 'VEKA (Vlaanderen)', role: 'Agence flamande énergie & climat', website: 'https://www.vlaanderen.be/veka' },
      { name: 'ORES', role: 'Gestionnaire de réseau de distribution (Wallonie)', website: 'https://www.ores.be' },
      { name: 'Fluvius', role: 'GRD (Flandre)', website: 'https://www.fluvius.be' },
      { name: 'Skeyes', role: 'Contrôle aérien — servitudes Brussels Airport', website: 'https://www.skeyes.be' },
    ],
  },
]

export const BR_SITES: WindSite[] = [
  // Brabant wallon
  { name: 'Perwez', lat: 50.62, lon: 4.81, type: 'onshore', capacityMW: 24, turbines: 8, operator: 'ENGIE', region: 'Brabant wallon', commissioned: 2012 },
  { name: 'Walhain', lat: 50.62, lon: 4.69, type: 'onshore', capacityMW: 18, turbines: 6, operator: 'ENGIE', region: 'Brabant wallon' },
  { name: 'Villers-la-Ville', lat: 50.58, lon: 4.53, type: 'onshore', capacityMW: 15, turbines: 5, operator: 'Luminus', region: 'Brabant wallon' },
  { name: 'Orp-Jauche', lat: 50.66, lon: 4.93, type: 'onshore', capacityMW: 21, turbines: 7, operator: 'Storm', region: 'Brabant wallon' },
  { name: 'Rebecq — Tubize', lat: 50.66, lon: 4.13, type: 'onshore', capacityMW: 12, turbines: 4, operator: 'Eneco', region: 'Brabant wallon' },
  { name: 'Sombreffe (limite BW)', lat: 50.53, lon: 4.61, type: 'onshore', capacityMW: 16, turbines: 5, operator: 'Storm', region: 'Brabant wallon' },
  { name: 'Genappe', lat: 50.61, lon: 4.45, type: 'onshore', capacityMW: 9, turbines: 3, operator: 'ENGIE', region: 'Brabant wallon' },

  // Brabant flamand
  { name: 'Tienen', lat: 50.81, lon: 4.94, type: 'onshore', capacityMW: 21, turbines: 7, operator: 'Aspiravi', region: 'Brabant flamand' },
  { name: 'Landen', lat: 50.75, lon: 5.08, type: 'onshore', capacityMW: 15, turbines: 5, operator: 'Eneco', region: 'Brabant flamand' },
  { name: 'Asse — Ternat (E40)', lat: 50.90, lon: 4.20, type: 'onshore', capacityMW: 12, turbines: 4, operator: 'Storm', region: 'Brabant flamand' },
  { name: 'Halle (E19)', lat: 50.73, lon: 4.24, type: 'onshore', capacityMW: 10, turbines: 3, operator: 'Eneco', region: 'Brabant flamand' },
  { name: 'Aarschot — Diest', lat: 50.99, lon: 4.84, type: 'onshore', capacityMW: 14, turbines: 5, operator: 'Aspiravi', region: 'Brabant flamand' },
  { name: 'Zaventem / logistique', lat: 50.88, lon: 4.49, type: 'onshore', capacityMW: 8, turbines: 3, operator: 'Eoly', region: 'Brabant flamand' },
  { name: 'Leuven — Rotselaar', lat: 50.95, lon: 4.71, type: 'onshore', capacityMW: 11, turbines: 4, operator: 'Ecopower', region: 'Brabant flamand' },
]

export const BR_BARRIERS: { group: string; items: Barrier[] }[] = [
  {
    group: 'Barrières légales & réglementaires',
    items: [
      {
        title: 'Servitudes de Brussels Airport & radars',
        severity: 'Élevée',
        body: "La zone de contrôle (CTR) et les radars de l'aéroport de Bruxelles-National (Zaventem), ainsi que les radars Défense, couvrent une grande partie du Brabant flamand et du nord du Brabant wallon. Les contraintes de hauteur et d'interférence radar (Skeyes) y bloquent ou rabotent de nombreux projets.",
      },
      {
        title: 'Frontière linguistique & double cadre',
        severity: 'Élevée',
        body: "Le territoire est partagé entre Région wallonne (permis unique, cadre de référence éolien) et Région flamande (omgevingsvergunning), plus Bruxelles. Un projet à cheval ou des parcs proches relèvent de régimes distincts, ce qui complique la planification d'ensemble.",
      },
      {
        title: 'Cadre de référence éolien wallon',
        severity: 'Moyenne',
        body: "En Brabant wallon, l'implantation suit le cadre de référence (productible minimal, lots de concertation, distances) ; les zones réellement disponibles sont restreintes par l'urbanisation diffuse et les périmètres de protection.",
      },
    ],
  },
  {
    group: 'Barrières sociales & d’acceptabilité',
    items: [
      {
        title: 'Très forte densité & péri-urbain',
        severity: 'Élevée',
        body: "Autour de Bruxelles, l'habitat diffus laisse peu de poches à plus de 400–600 m des habitations. Le Brabant wallon, résidentiel et aisé, génère une opposition organisée et des recours fréquents.",
      },
      {
        title: 'Paysage & patrimoine',
        severity: 'Moyenne',
        body: "Plateaux agricoles ouverts, sites classés (ex. abbaye de Villers-la-Ville, champ de bataille de Waterloo) et co-visibilités limitent les implantations et nourrissent les contestations.",
      },
      {
        title: 'Participation citoyenne',
        severity: 'Variable',
        body: "Les projets portés ou co-financés par des coopératives (Ecopower, Courant d'Air) rencontrent une bien meilleure acceptation : levier déterminant pour débloquer le Brabant.",
      },
    ],
  },
  {
    group: 'Barrières techniques & réseau',
    items: [
      {
        title: 'Capacité de raccordement (ORES / Fluvius)',
        severity: 'Moyenne',
        body: "Le réseau de distribution local peut être saturé sur les plateaux agricoles éloignés des postes haute tension ; le coût de raccordement pèse sur les petits parcs brabançons.",
      },
      {
        title: 'Morcellement des sites',
        severity: 'Moyenne',
        body: "Faute de grands espaces continus, les parcs sont petits (3 à 8 machines), ce qui dégrade l'économie d'échelle et la rentabilité par rapport aux grands parcs du Hainaut ou de Flandre.",
      },
      {
        title: 'Hauteur limitée des machines',
        severity: 'Variable',
        body: "Les servitudes aéronautiques imposent souvent des turbines bridées en hauteur de bout de pale, réduisant le productible par rapport aux machines de dernière génération.",
      },
    ],
  },
]
