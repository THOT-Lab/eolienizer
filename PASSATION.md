# Eolienizer — État du projet & passation

## Statut : ✅ FONCTIONNEL — build de production réussi (`npm run build` OK, typecheck OK)

Plateforme React/Vite/TS/Tailwind sur l'énergie éolienne, 6 onglets, prête pour GitHub Pages
(THOT Labs). Données réalistes mais **approximatives** (GWEC/IRENA/WindEurope), marquées comme telles.

## Fait (tout le périmètre demandé est codé)
- **Scaffold complet** : Vite+React18+TS, Tailwind (thème sombre), favicon, deps installées.
- **Données** : `src/data/` — windData.ts (42 pays : prod/install/historique sigmoïde + constructeurs),
  turbines.ts (6 types + physique), belgium.ts, brabant.ts.
- **Composants** : layout (Header/TabNav/Logo animé), ui (Modal, Panel, Stat, Chip, SegmentedToggle,
  ManufacturerThumb, Disclaimer), maps (WorldChoropleth d3-geo + GaugeDial + PointMap Leaflet),
  diagrams (schémas SVG cotés HAWT onshore/offshore/flottant/Darrieus/Savonius/petit), sector (acteurs+barrières).
- **Onglet 1 Technologie** : principes physiques, sélecteur 6 types, schéma coté + specs physiques/énergétiques + pros/cons.
- **Onglet 2 Production** : choroplèthe mondiale + jauge au survol + modale constructeurs (vignette, type, lien).
- **Onglet 3 Installation** : choroplèthe + jauge + modale fiche pays avec courbe historique (Recharts) + ajouts 2025.
- **Onglet 4 Comparatif** : sélecteur multi-pays (Monde épinglé), toggle MW/nombre, courbes 1980→2025.
- **Onglet 5 Belgique** : analyse sectorielle (liens), carte Leaflet (offshore+onshore), barrières légales/sociales/techniques.
- **Onglet 6 Brabant** : idem pour Brabant wallon+flamand+Bruxelles.
- **Déploiement** : `.github/workflows/deploy.yml` (GitHub Pages via Actions), README.md, base `./`.

## Reste à faire (validation & finitions — NON bloquant)
1. **Tester le rendu visuel réel** : `npm run dev` puis vérifier chaque onglet dans le navigateur
   (le build compile mais le rendu n'a pas été observé visuellement).
2. **Points de vigilance à vérifier en priorité** :
   - `react-leaflet` en `<React.StrictMode>` : risque d'erreur "Map container already initialized"
     (double-mount). Si ça plante → soit retirer StrictMode dans `src/main.tsx`, soit ajouter une `key` au MapContainer.
   - Carte choroplèthe `WorldChoropleth.tsx` : vérifier alignement tooltip/jauge au survol et que les
     pays sans données sont bien grisés.
   - Schémas SVG `diagrams/TurbineDiagram.tsx` : vérifier que les flèches de cotation et labels ne se
     chevauchent pas trop (surtout offshore/flottant) ; ajuster coordonnées si besoin.
3. **Bundle > 500 kB** (warning) : optionnel — code-splitter les onglets cartes (Leaflet/Recharts) via `React.lazy`.
4. **Affiner les données** si souhaité (chiffres 2025 exacts, parcs Brabant précis, logos réels des constructeurs).
5. **Git** : non initialisé. Faire `git init` + commit + push vers le repo THOT Labs (voir README).

## Commandes
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc --noEmit && vite build  -> dist/
npm run lint     # tsc --noEmit
```

## Stack / conventions
React 18, Vite 5, TS strict, Tailwind (poids custom `font-600/700` ajoutés dans la config),
d3-geo+topojson+world-atlas (cartes monde), react-leaflet (cartes BE/Brabant), Recharts, framer-motion, lucide-react.
Tout en **français**, thème sombre THOT Labs.

---

## PROMPT POUR L'IA SUIVANTE (copier-coller)

> Tu reprends le projet **Eolienizer** (dossier `/Users/laurentpacoud/Desktop/AI_VScode/Eolienizer`),
> une plateforme React+Vite+TypeScript+Tailwind sur l'énergie éolienne (6 onglets), destinée à
> GitHub Pages pour THOT Labs. Le code est **complet et le build passe** (`npm run build` OK).
> Lis d'abord `PASSATION.md` et `README.md`.
>
> Ta mission : **valider et finaliser visuellement** sans casser l'existant.
> 1. Lance `npm install` puis `npm run dev` et inspecte les 6 onglets dans le navigateur.
> 2. Corrige en priorité tout crash de `react-leaflet` sous StrictMode (onglets Belgique/Brabant) :
>    si erreur "Map container already initialized", ajoute une `key` unique au `MapContainer` dans
>    `src/components/maps/PointMap.tsx` ou retire `<React.StrictMode>` dans `src/main.tsx`.
> 3. Vérifie le survol/clic de la carte mondiale (`WorldChoropleth.tsx`) : jauge bien positionnée,
>    modales (Production = constructeurs, Installation = courbe historique) qui s'ouvrent.
> 4. Vérifie que les schémas SVG cotés (`diagrams/TurbineDiagram.tsx`) sont lisibles ; ajuste les
>    coordonnées des flèches de dimension si elles se chevauchent.
> 5. Garde tout en **français**, conserve le thème sombre et le style. Ne change pas l'architecture
>    des données (`src/data/`). Reste économe.
> 6. Optionnel si le temps le permet : `React.lazy` sur les onglets cartes pour réduire le bundle ;
>    affiner les chiffres 2025.
> Termine par `npm run build` qui doit rester vert, puis indique au user les étapes git pour pousser
> sur GitHub Pages (voir README).
