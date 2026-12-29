/**
 * Charge la base d'aliments CIQUAL embarquée (src/data/foods.json).
 * Régénérer ce fichier avec : python scripts/build_foods.py
 */
import donnees from '@/data/foods.json';
import type { Aliment } from '@/logic/aliments';

interface FoodsJson {
  source: string;
  aliments: Aliment[];
}

const contenu = donnees as FoodsJson;

export const SOURCE_DONNEES = contenu.source;
export const ALIMENTS: Aliment[] = contenu.aliments;

/** Index par code CIQUAL pour retrouver un aliment rapidement. */
const PAR_CODE = new Map<number, Aliment>(ALIMENTS.map((a) => [a.code, a]));

export function alimentParCode(code: number): Aliment | undefined {
  return PAR_CODE.get(code);
}
