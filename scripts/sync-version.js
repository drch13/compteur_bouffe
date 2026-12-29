#!/usr/bin/env node
/**
 * Synchronise la version de app.json avec le tag de release GitHub.
 *
 * Usage CI : GitHub Actions définit automatiquement GITHUB_REF_NAME (le nom du
 * tag, ex. « v1.2.3 ») — le workflow n'a qu'à exécuter ce script.
 * Usage local : node scripts/sync-version.js v1.2.3
 *
 * Le tag doit suivre le semantic versioning : v1.2.3 (le « v » initial est
 * facultatif ; suffixe de pré-version accepté : v1.2.3-beta.1).
 *
 * - expo.version              ← « 1.2.3 » (sans le « v » initial)
 * - expo.android.versionCode  ← major*1 000 000 + minor*1 000 + patch
 *   (entier strictement croissant ; minor et patch doivent rester < 1000)
 *
 * expo prebuild reporte ces valeurs dans versionName / versionCode du build
 * gradle généré, donc l'APK porte la version du tag.
 */
const fs = require('node:fs');
const path = require('node:path');

const tag = (process.argv[2] || process.env.GITHUB_REF_NAME || '').trim();
const match = /^v?(\d+)\.(\d+)\.(\d+)(?:[-+][0-9A-Za-z.-]+)?$/.exec(tag);

if (!match) {
  console.error(`Tag invalide : « ${tag} ». Format attendu : v1.2.3 (semver).`);
  process.exit(1);
}

const majeur = Number(match[1]);
const mineur = Number(match[2]);
const patch = Number(match[3]);

if (mineur >= 1000 || patch >= 1000) {
  console.error('mineur et patch doivent être < 1000 pour le calcul de versionCode.');
  process.exit(1);
}

const version = tag.replace(/^v/, '');
const versionCode = majeur * 1000000 + mineur * 1000 + patch;

const cheminAppJson = path.join(__dirname, '..', 'app.json');
const appJson = JSON.parse(fs.readFileSync(cheminAppJson, 'utf8'));

appJson.expo.version = version;
appJson.expo.android = appJson.expo.android || {};
appJson.expo.android.versionCode = versionCode;

fs.writeFileSync(cheminAppJson, JSON.stringify(appJson, null, 2) + '\n');
console.log(`app.json synchronisé : version=${version} versionCode=${versionCode} (tag ${tag})`);
