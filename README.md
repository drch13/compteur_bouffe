# Compteur Bouffe

Application mobile de suivi nutritionnel quotidien — besoins en calories,
protéines, eau et calcium, jauges de progression et saisie des repas appuyée sur
la table CIQUAL de l'Anses. **Une seule base de code pour Android et iOS** :
React Native + Expo (SDK 58) + TypeScript, navigation par Expo Router, stockage
100 % local (aucun compte, aucun serveur).

## Fonctionnalités

- **Vue « Aujourd'hui »** : 4 jauges horizontales (protéines, calories, eau,
  calcium) affichant le cumul du jour « x / objectif y » ; section « Repas »
  dépliable listant les saisies du jour (suppression avec confirmation) ;
  barre du bas avec bouton **historique** (icône 3 bâtonnets) et bouton **+**
  d'ajout d'aliment.
- **Paramètres** : sexe, âge, taille, poids actuel, niveau d'activité physique
  (NAP), grossesse et trimestre, poids d'avant grossesse. Les besoins sont
  recalculés **en direct** dans un aperçu avant enregistrement.
- **Saisie d'un aliment** : choix du repas (petit-déjeuner, déjeuner, dîner,
  collation — suggéré selon l'heure), date et heure modifiables, recherche dans
  les **3 484 aliments CIQUAL** (insensible aux accents et à la casse), portion
  **en grammes ou en unités** (œuf, pot de yaourt, tranche de pain… avec poids
  d'une unité pré-rempli et modifiable), aperçu des apports avant validation.
- **Historique** : liste des jours saisis (du plus récent au plus ancien) avec
  totaux ; le détail d'un jour montre les 4 jauges et les repas groupés par
  type, avec suppression.
- **Données locales** : profil et prises stockés sur le téléphone via
  `expo-sqlite/kv-store`. Les valeurs nutritionnelles de chaque prise sont
  figées au moment de la saisie (instantané) pour un historique stable.

## Composants (architecture)

```
src/
  app/                     Écrans = routes Expo Router
    _layout.tsx            Navigateur Stack + fournisseur de données global
    index.tsx              Vue « Aujourd'hui »
    parametres.tsx         Profil et besoins calculés
    saisie.tsx             Ajout d'un aliment
    historique.tsx         Liste des jours saisis
    jour/[date].tsx        Détail d'une journée
  components/
    Jauge.tsx              Jauge horizontale (bleu en cours, vert objectif atteint)
    LignePrise.tsx         Ligne d'une prise alimentaire (+ suppression)
    IconeHistorique.tsx    Icône 3 bâtonnets dessinée en Views
  logic/                   Moteur de calcul pur, testé unitairement
    besoins.ts             Formules : Mifflin-St Jeor, NAP, grossesse, protéines, eau, calcium
    aliments.ts            Recherche d'aliments et apports d'une portion
    totaux.ts              Cumuls journaliers et regroupement par repas
    dates.ts               Dates en heure locale, libellés français
    types.ts               Types partagés (Profil, Besoins, PriseAlimentaire…)
  data/
    foods.json             Extrait CIQUAL embarqué (GÉNÉRÉ — ne pas éditer à la main)
    aliments.ts            Chargement et index de foods.json
  store/
    stockage.ts            Persistance locale (expo-sqlite/kv-store)
    AppContext.tsx         Contexte React : profil, besoins, prises, actions
  ui/
    format.ts              Formatage des nombres à la française (virgule)
scripts/
  build_foods.py                Régénère src/data/foods.json depuis les sources
  sync-version.js               Tag semver → version de app.json (utilisé par la CI)
  generate-placeholder-icons.js Icônes placeholder pour la CI (push connecteur = texte seul)
  prepare-ci-transport.js       Régénère les .gz.b64 (transport compressé des gros fichiers)
.github/
  workflows/build-apk.yml       Build APK sur tag semver (runners GitHub, sans EAS)
docs/                      Documents de référence (formules et recommandations)
```

## Sources des données et des composants tiers

### Formules de calcul

Issues de vos documents dans `docs/`, elles-mêmes sourcées :

| Besoin | Formule | Référence |
|---|---|---|
| Calories | DER (Mifflin-St Jeor) × NAP (1,4 / 1,6 / 1,8 / 2,0) | Mifflin et al. 1990 (DOI 10.1093/ajcn/51.2.241) ; EFSA 2013 |
| Grossesse (énergie) | besoin d'avant grossesse + 70 / 260 / 500 kcal selon le trimestre | EFSA 2013 / ANSES 2019 |
| Protéines | 0,83 g/kg/j (+ 1 / 9 / 28 g selon le trimestre) | EFSA 2012 |
| Eau | 2,0 L/j (femme), 2,5 L/j (homme), 2,3 L/j (grossesse) | EFSA 2010 / ANSES |
| Calcium | 950 mg/j | ANC ANSES adulte (valeur indicative) |

### Base d'aliments CIQUAL — précisions importantes

- La table **CIQUAL 2025** est la table officielle de l'**Anses** (3 484 aliments,
  licence ouverte Etalab 2.0). **Mais** au moment de la construction de cette
  application, les points de téléchargement officiels étaient indisponibles
  (erreur 404 sur `ciqual.anses.fr`, maintenance sur
  `entrepot.recherche.data.gouv.fr`).
- Les fichiers ont donc été récupérés via le **dépôt GitHub
  [`ar11tehau/food`](https://github.com/ar11tehau/food)**, qui miroir la table
  officielle en JSON (`data/ciqual.json`, généré depuis le XLSX officiel) :
  - `data/ciqual.json` → composition (énergie, protéines, eau, calcium pour 100 g) ;
  - `data/portions.json` → portions habituelles de l'étude **INCA3** (Anses,
    2014-2015, données ouvertes) utilisées pour pré-remplir les quantités ;
  - `server/unites.js` → règles de poids d'une unité (œuf = 50 g, pot = 125 g…),
    **portées** dans `scripts/build_foods.py` (licence MIT, copyright 2026 ar11tehau).
- `scripts/build_foods.py` documente les URL exactes et télécharge les sources
  dans `scripts/.cache/` (non commité) ; il peut être adapté pour pointer
  directement vers le XLSX officiel de l'Anses quand celui-ci sera de nouveau
  accessible.

### Stack technique

Expo SDK 58, expo-router, expo-sqlite (kv-store), react-native-safe-area-context,
react-native-screens, @react-native-community/datetimepicker, vitest (tests),
ESLint (eslint-config-expo).

> **Licences et texts complets** (Etalab 2.0, MIT, références DOI) :
> voir **[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)**.

## Hypothèses retenues (validées par le commanditaire le 28/12/2026)

1. **Calcium = 950 mg/j**, y compris pendant la grossesse (absent des documents
   de référence ; modifiable dans `src/logic/besoins.ts`).
2. **Eau** : la jauge compte l'eau totale — boissons **et** eau contenue dans
   les aliments (définition EFSA).
3. **Grossesse** : les calculs (énergie et protéines) utilisent le poids
   d'avant grossesse ; le champ est facultatif et retombe sur le poids actuel
   s'il est vide.
4. **Base CIQUAL via le miroir GitHub** décrit ci-dessus, en attendant le
   rétablissement des téléchargements officiels Anses.

Ces valeurs sont des **estimations de population, pas une prescription
médicale** ; pour une situation particulière, faire valider les objectifs par un
professionnel de santé.

## Lancer l'application (test sur téléphone)

Prérequis : Node.js, et l'app **Expo Go** sur le téléphone (même Wi-Fi que
l'ordinateur).

```sh
npm install       # une seule fois
npx expo start    # puis scanner le QR code avec Expo Go (Android) ou l'appareil photo (iPhone)
```

## Build APK automatique (GitHub Actions, sans EAS)

Le workflow [`.github/workflows/build-apk.yml`](.github/workflows/build-apk.yml)
build l'APK **sur les runners GitHub** — aucun compte Expo, aucun secret à
configurer. Il se déclenche à chaque **tag semver** poussé (avec ou sans
préfixe `v`) :

```sh
git fetch origin               # le dépôt est public : fetch anonyme
git tag 0.1.0 origin/main      # le tag pointe sur le commit distant à jour
git push origin 0.1.0          # déclenche le workflow (connexion GitHub demandée une fois)
```

Le workflow enchaîne : tests unitaires + typecheck → version extraite du tag
(`scripts/sync-version.js` : `versionName` + `versionCode` dans l'APK) →
`expo prebuild` → installation du SDK Android (versions lues dans
`node_modules/react-native/gradle/libs.versions.toml`, donc suivies
automatiquement lors des mises à jour de React Native) → configuration de la
signature release (keystore fixe via secrets GitHub Actions) →
`./gradlew assembleRelease` → **release GitHub avec l'APK attaché**.
Le dépôt étant public, les minutes Actions sont gratuites.

### Piège SDK Android : plateformes API 37+ publiées en versions mineures

Depuis l'API 37, Google ne publie plus le paquet `platforms;android-37` mais des
**versions mineures** : `platforms;android-37.0`, `android-37.1`, `android-37.2`
(visibles dans [repository2-3.xml](https://dl.google.com/android/repository/repository2-3.xml)).
Or AGP < 9.3 (le projet utilise 9.2.1, épinglé par React Native 0.88) cherche
toujours le répertoire `platforms/android-37`. Contournement appliqué dans le
workflow (step « Installer les composants du SDK Android requis », référence :
[actions/runner-images#13859](https://github.com/actions/runner-images/issues/13859)) :

1. installer `platforms;android-37.0` via `sdkmanager` — ou simplement détecter
   sa présence, les runners GitHub le préinstallent sous ce nom ;
2. créer le symlink `platforms/android-37` → `platforms/android-37.0`.

**Ne pas plafonner le compileSdk à 36** pour contourner le problème : les AAR des
modules Expo SDK 58 déclarent `minCompileSdk=37` (métadonnées AAR) et AGP refuse
de les lier à un projet compilé contre android-36. Les versions (compileSdk,
build-tools, NDK) sont lues dans
`node_modules/react-native/gradle/libs.versions.toml`, donc suivies
automatiquement lors des montées de version de React Native. Si AGP passe un jour
à ≥ 9.3, le symlink pourra être retiré (inoffensif en attendant).

Piège shell rencontré au passage : sous `set -o pipefail`, un
`echo "$XML" | grep -q …` échoue par SIGPIPE dès que `grep -q` trouve une
correspondance précoce — d'où un `grep` sur fichier (`curl -o` puis `grep`)
dans le workflow.

Particularités à connaître :

- **Push via le connecteur GitHub MCP = texte uniquement.** Les 6 PNG d'`assets/`
  ont été ajoutés au dépôt distant manuellement via l'interface web GitHub ;
  toute future mise à jour binaire (icônes, PDF de `docs/`) devra repasser par
  là. Le workflow génère des **icônes placeholder**
  (`scripts/generate-placeholder-icons.js`) uniquement si les fichiers manquent.
  Les PDF de `docs/` ne sont pas sur le distant ; leurs équivalents `.md` y sont.
- **Signature release par keystore fixe** (à partir de la 0.1.1) : le keystore
  est stocké dans les **secrets GitHub Actions** (`KEYSTORE_B64` = keystore en
  base64, `KEYSTORE_PASSWORD`), jamais dans le dépôt. Toutes les versions signées
  avec cette clé s'installent **par-dessus** la précédente — les données locales
  (profil, historique) sont conservées lors de la mise à jour. Sans les secrets,
  un tag fait **échouer** le build plutôt que de publier un APK re-signé en debug.
  **Sauvegardez le keystore et son mot de passe hors de GitHub** (copie locale :
  `../compteur_bouffe-keystore/`, hors du dépôt) : les perdre rendrait impossibles
  les mises à jour signées et bloquerait un jour une publication Play Store.
- **iPhone** : inchangé — Apple n'autorise pas l'installation libre équivalent
  au `.apk` ; il faut un compte **Apple Developer** (99 $/an) pour TestFlight ou
  l'App Store. Sans ce compte, seule Expo Go fonctionne sur iPhone.
- Les historiques git **local et distant sont indépendants** (le connecteur crée
  ses propres commits). En local, git fonctionne normalement ; pour mettre à
  jour le distant, on repasse par le connecteur.

## Tests et vérifications

```sh
npm test            # 39 tests unitaires du moteur de calcul (vitest)
npm run typecheck   # vérification TypeScript (tsc --noEmit)
npx eslint .        # analyse statique
```

Les tests reprennent les exemples chiffrés des documents de référence (DER de
1 320,25 kcal pour une femme de 30 ans / 60 kg / 165 cm, majorations de
grossesse, suppléments protéiques, etc.).

## Régénérer la base d'aliments

```sh
python scripts/build_foods.py
```

Télécharge les sources si absentes de `scripts/.cache/` et réécrit
`src/data/foods.json`.
