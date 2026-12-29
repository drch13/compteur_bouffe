#!/usr/bin/env node
/**
 * Régénère les fichiers de transport compressé pour la CI GitHub Actions.
 *
 * Pourquoi : le push vers GitHub se fait via le connecteur GitHub MCP, limité
 * à du texte et à des payloads raisonnables. Les deux gros fichiers texte du
 * projet (src/data/foods.json ~630 Ko, package-lock.json ~480 Ko) sont donc
 * transportés sous forme gzip + base64 (fichiers *.gz.b64, ~6× plus petits,
 * en ASCII pur). Le workflow les restaure sur le runner :
 *
 *   base64 -d src/data/foods.json.gz.b64 | gunzip > src/data/foods.json
 *   base64 -d package-lock.json.gz.b64 | gunzip > package-lock.json
 *
 * À relancer après toute modification de foods.json ou du lockfile :
 *   node scripts/prepare-ci-transport.js
 */
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const racine = path.join(__dirname, '..');
const FICHIERS = ['src/data/foods.json', 'package-lock.json'];

for (const relatif of FICHIERS) {
  const chemin = path.join(racine, relatif);
  const original = fs.readFileSync(chemin);
  const compresse = zlib.gzipSync(original, { level: 9 });
  const b64 = compresse.toString('base64');
  fs.writeFileSync(chemin + '.gz.b64', b64 + '\n');
  console.log(
    `${relatif}.gz.b64 : ${Math.round(original.length / 1024)} Ko → ${Math.round(b64.length / 1024)} Ko`,
  );
}
