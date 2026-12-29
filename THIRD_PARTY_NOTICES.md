# Notices de tiers — sources de données et code réutilisé

## Table CIQUAL 2025 (Anses)

- **Contenu** : composition nutritionnelle de 3 484 aliments, valeurs pour 100 g
  (énergie, protéines, eau, calcium utilisés par cette application).
- **Source officielle** : Anses, *Table de composition nutritionnelle des aliments
  Ciqual 2025*, https://ciqual.anses.fr — jeu de données
  doi:10.57745/RDMHWY (entrepot.recherche.data.gouv.fr).
- **Licence** : Licence Ouverte / Open Licence Etalab 2.0
  (https://www.etalab.gouv.fr/licence-ouverte-open-licence/).
- **Fichier utilisé** : `ciqual.json` du dépôt https://github.com/ar11tehau/food
  (miroir JSON généré depuis le XLSX officiel), téléchargé par
  `scripts/build_foods.py` dans `scripts/.cache/`.

## Portions habituelles INCA3 (Anses)

- **Contenu** : portion habituelle par aliment (médiane des quantités consommées
  par prise chez l'adulte), en grammes — utilisée pour pré-remplir les quantités.
- **Source** : étude INCA3, Anses 2014-2015, données ouvertes data.gouv.fr,
  via `portions.json` du même dépôt miroir.

## Règles de saisie « à l'unité » (poids d'une unité)

- **Contenu** : poids moyen d'une unité (partie mangée) pour les aliments qui se
  comptent (œuf = 50 g, pot de yaourt = 125 g, tranche de pain de mie = 25 g…),
  portés dans `scripts/build_foods.py` (`REGLES_UNITE`).
- **Source** : `server/unites.js` du projet https://github.com/ar11tehau/food.
- **Licence** : MIT — copyright (c) 2026 ar11tehau. Texte de la licence :

```
MIT License

Copyright (c) 2026 ar11tehau

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Références des formules de calcul

Les formules des besoins quotidiens sont documentées dans `docs/` :

- Mifflin-St Jeor (1990), DOI 10.1093/ajcn/51.2.241 — dépense de repos.
- EFSA, *Dietary Reference Values for energy* (2013), DOI 10.2903/j.efsa.2013.3005
  — valeurs NAP/PAL 1,4 / 1,6 / 1,8 / 2,0 et majorations de grossesse
  +70 / +260 / +500 kcal/j.
- EFSA, *Dietary Reference Values for protein* (2012) — 0,83 g/kg/j,
  suppléments de grossesse +1 / +9 / +28 g/j.
- EFSA, *Dietary Reference Values for water* (2010) — 2,0 L/j (femme),
  2,5 L/j (homme), +300 mL/j pendant la grossesse.
- ANSES, ANC calcium adulte : 950 mg/j (valeur indicative, inchangée pendant
  la grossesse).
