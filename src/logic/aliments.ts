/** Recherche dans la base d'aliments et calcul des apports d'une portion. */

/** Un aliment de la base CIQUAL embarquée (valeurs pour 100 g). */
export interface Aliment {
  code: number;
  nom: string;
  groupe: string | null;
  /** Énergie pour 100 g, en kcal (null si non renseigné). */
  kcal: number | null;
  /** Protéines pour 100 g, en g. */
  proteines: number | null;
  /** Eau pour 100 g, en g (1 g = 1 mL). */
  eau: number | null;
  /** Calcium pour 100 g, en mg. */
  calcium: number | null;
  /** Portion habituelle en grammes (étude INCA3), null si inconnue. */
  portion: number | null;
  /** Saisie à l'unité possible (œuf, pot, tranche…) avec le poids d'une unité. */
  unite: { grammes: number; singulier: string; pluriel: string } | null;
}

/** Apports d'une quantité donnée d'aliment. */
export interface Apports {
  kcal: number;
  proteinesG: number;
  eauMl: number;
  calciumMg: number;
}

/**
 * Normalise une chaîne pour la recherche : minuscules, sans accents,
 * œ→oe, ponctuation remplacée par des espaces.
 */
export function normaliser(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/[^a-z0-9%]+/g, ' ')
    .trim();
}

/**
 * Recherche des aliments dont le nom contient tous les mots de la requête
 * (insensible aux accents et à la casse). Les correspondances en début de nom
 * et les noms courts remontent en premier.
 */
export function rechercherAliments(
  aliments: Aliment[],
  requete: string,
  limite = 30,
): Aliment[] {
  const q = normaliser(requete);
  if (!q) return [];
  const mots = q.split(' ').filter(Boolean);

  const resultat: { aliment: Aliment; score: number }[] = [];
  for (const aliment of aliments) {
    const nom = normaliser(aliment.nom);
    if (!mots.every((m) => nom.includes(m))) continue;
    let score = nom.indexOf(q); // position de la requête complète (-1 si mots dispersés)
    if (score === -1) score = 1000;
    if (nom.startsWith(q)) score -= 500;
    score += nom.length / 1000; // à pertinence égale, nom le plus court d'abord
    resultat.push({ aliment, score });
  }
  resultat.sort((a, b) => a.score - b.score);
  return resultat.slice(0, limite).map((r) => r.aliment);
}

/** Apports pour une quantité en grammes (les valeurs null sont comptées à 0). */
export function apportsPour(aliment: Aliment, grammes: number): Apports {
  const facteur = grammes / 100;
  return {
    kcal: (aliment.kcal ?? 0) * facteur,
    proteinesG: (aliment.proteines ?? 0) * facteur,
    eauMl: (aliment.eau ?? 0) * facteur,
    calciumMg: (aliment.calcium ?? 0) * facteur,
  };
}

/** Convertit une quantité saisie en unités vers des grammes. */
export function unitesVersGrammes(aliment: Aliment, unites: number): number {
  return unites * (aliment.unite?.grammes ?? 0);
}
