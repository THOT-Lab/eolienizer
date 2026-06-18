# Eolienizer · THOT Labs

🌐 **Site publié** : https://thot-lab.github.io/eolienizer/

Plateforme interactive sur le développement de l'énergie éolienne. Six onglets, données
approximatives à vocation pédagogique (ordres de grandeur GWEC / IRENA / WindEurope).

> ⚠️ Les chiffres sont **réalistes mais approximatifs** (démonstrateur). À recalibrer avec des
> sources officielles avant tout usage décisionnel.

## Fonctionnalités

| Onglet | Contenu |
| --- | --- |
| **1 · Technologie** | Principes physiques (loi du cube, limite de Betz…), schémas SVG cotés (flèches de dimension) et caractéristiques physiques/énergétiques pour 6 types d'éoliennes (HAWT terrestre, offshore posée, flottante, Darrieus, Savonius, petit éolien). |
| **2 · Production** | Carte choroplèthe mondiale de la fabrication. Survol → cadran (jauge) ; clic → sous-fenêtre des constructeurs du pays (type, modèle, vignette, lien web). |
| **3 · Installation** | Carte choroplèthe du parc installé. Survol → cadran ; clic → fiche pays + courbe historique d'installation + ajouts 2025. |
| **4 · Comparatif** | Courbes multi-pays de 1980 à 2025. Barre d'outils de sélection (« Monde » épinglé en tête), bascule MW / nombre d'éoliennes. |
| **5 · Belgique** | Analyse sectorielle (acteurs + liens), carte des parcs (offshore mer du Nord + onshore), barrières légales / sociales / techniques. |
| **6 · Brabant** | Idem pour les provinces du Brabant (wallon + flamand + Bruxelles), avec les contraintes propres (aéroport, densité). |

## Stack

- **Vite + React 18 + TypeScript**
- **TailwindCSS** (thème sombre THOT Labs)
- **d3-geo + topojson + world-atlas** (cartes choroplèthes mondiales)
- **react-leaflet + Leaflet** (cartes à points Belgique / Brabant)
- **Recharts** (graphiques)
- **framer-motion** (animations / modales) · **lucide-react** (icônes)

## Démarrer en local

```bash
npm install
npm run dev      # http://localhost:5173
```

Autres commandes :

```bash
npm run build    # build de production -> dist/
npm run preview  # prévisualise le build
npm run lint     # vérification TypeScript (tsc --noEmit)
```

## Déploiement sur GitHub Pages (THOT Labs)

Lien public : https://thot-lab.github.io/eolienizer/

Le projet est prêt pour GitHub Pages (`base: './'` dans `vite.config.ts`, donc indépendant du nom
du dépôt).

1. Créez le dépôt sur le GitHub THOT Labs et poussez le code :
   ```bash
   git init
   git add .
   git commit -m "Eolienizer — plateforme éolienne"
   git branch -M main
   git remote add origin https://github.com/THOT-Lab/eolienizer.git
   git push -u origin main
   ```
2. Dans **Settings → Pages**, choisissez **Source : GitHub Actions**.
3. Le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) build et publie
   automatiquement à chaque push sur `main`.

## Structure

```
src/
  data/         # jeux de données (pays, types d'éoliennes, Belgique, Brabant)
  components/
    layout/     # en-tête, navigation, logo
    ui/         # primitives (Panel, Stat, Chip, Modal, toggles…)
    maps/       # WorldChoropleth (d3) + PointMap (Leaflet) + jauge
    diagrams/   # schémas SVG cotés des éoliennes
    sector/     # blocs acteurs + barrières (Belgique/Brabant)
  tabs/         # les 6 onglets
```
