/** Agrégation des prises alimentaires en totaux journaliers. */
import { cleDateIso } from './dates';
import type { PriseAlimentaire, TotauxJour, TypeRepas } from './types';

export const TOTAL_VIDE: TotauxJour = { kcal: 0, proteinesG: 0, eauMl: 0, calciumMg: 0 };

/** Additionne les apports d'une liste de prises. */
export function additionner(prises: PriseAlimentaire[]): TotauxJour {
  const totaux = { ...TOTAL_VIDE };
  for (const p of prises) {
    totaux.kcal += p.kcal;
    totaux.proteinesG += p.proteinesG;
    totaux.eauMl += p.eauMl;
    totaux.calciumMg += p.calciumMg;
  }
  return totaux;
}

/** Prises d'un jour donné (clé « AAAA-MM-JJ », heure locale). */
export function prisesDuJour(prises: PriseAlimentaire[], cleJour: string): PriseAlimentaire[] {
  return prises.filter((p) => cleDateIso(p.dateHeure) === cleJour);
}

/** Totaux d'un jour donné. */
export function totauxDuJour(prises: PriseAlimentaire[], cleJour: string): TotauxJour {
  return additionner(prisesDuJour(prises, cleJour));
}

/** Regroupe les prises par type de repas, dans l'ordre de la journée. */
export function parTypeRepas(
  prises: PriseAlimentaire[],
): { type: TypeRepas; prises: PriseAlimentaire[] }[] {
  const ordre: TypeRepas[] = ['petit-dejeuner', 'dejeuner', 'diner', 'collation'];
  return ordre
    .map((type) => ({
      type,
      prises: prises
        .filter((p) => p.typeRepas === type)
        .sort((a, b) => a.dateHeure.localeCompare(b.dateHeure)),
    }))
    .filter((g) => g.prises.length > 0);
}

/** Clés des jours ayant au moins une prise, de la plus récente à la plus ancienne. */
export function joursAvecPrises(prises: PriseAlimentaire[]): string[] {
  const jours = new Set(prises.map((p) => cleDateIso(p.dateHeure)));
  return [...jours].sort().reverse();
}
