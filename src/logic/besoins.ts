/**
 * Calcul des besoins quotidiens à partir du profil utilisateur.
 *
 * Sources (voir docs/) :
 * - Dépense énergétique de repos : équation de Mifflin-St Jeor (Mifflin et al.,
 *   1990, DOI 10.1093/ajcn/51.2.241).
 * - Dépense totale = DER × NAP, avec les valeurs PAL de l'EFSA (1,4 / 1,6 / 1,8 / 2,0).
 * - Grossesse : on part du besoin d'avant grossesse (poids initial) puis on ajoute
 *   la majoration moyenne EFSA/ANSES du trimestre (+70 / +260 / +500 kcal/j),
 *   sans la multiplier une seconde fois par le NAP.
 * - Protéines : PRI EFSA de 0,83 g/kg/j (poids initial pendant la grossesse),
 *   supplément de +1 / +9 / +28 g/j selon le trimestre.
 * - Eau : apport satisfaisant EFSA de 2,0 L/j (femme) et 2,5 L/j (homme) ;
 *   2,3 L/j pendant la grossesse.
 * - Calcium : ANC ANSES de 950 mg/j pour l'adulte, inchangée pendant la
 *   grossesse (l'absorption intestinale s'adapte). Valeur indicative.
 *
 * Ce sont des estimations de population, pas une prescription médicale.
 */
import type { Besoins, Profil, Trimestre } from './types';

/** Majoration énergétique moyenne EFSA/ANSES par trimestre, en kcal/j. */
const MAJORATION_KCAL: Record<Trimestre, number> = { 1: 70, 2: 260, 3: 500 };

/** Supplément protéique EFSA par trimestre, en g/j. */
const SUPPLEMENT_PROTEINES: Record<Trimestre, number> = { 1: 1, 2: 9, 3: 28 };

/** PRI EFSA adulte, en g/kg/j. */
const PROTEINES_G_PAR_KG = 0.83;

/** Apport satisfaisant en eau totale (EFSA), en mL/j. */
const EAU_FEMME_ML = 2000;
const EAU_HOMME_ML = 2500;
const EAU_GROSSESSE_ML = 2300;

/** ANC calcium adulte (ANSES), en mg/j. */
const CALCIUM_MG = 950;

/**
 * Poids de référence pour les calculs : poids d'avant grossesse pendant une
 * grossesse (recommandation EFSA/ANSES), poids actuel sinon.
 */
export function poidsDeReference(profil: Profil): number {
  if (profil.grossesse && profil.poidsAvantGrossesseKg != null) {
    return profil.poidsAvantGrossesseKg;
  }
  return profil.poidsKg;
}

/** Dépense énergétique de repos estimée par Mifflin-St Jeor, en kcal/j. */
export function derMifflinStJeor(profil: Profil): number {
  const base = 10 * poidsDeReference(profil) + 6.25 * profil.tailleCm - 5 * profil.age;
  return profil.sexe === 'homme' ? base + 5 : base - 161;
}

/** Besoins quotidiens complets dérivés du profil. */
export function calculerBesoins(profil: Profil): Besoins {
  const der = derMifflinStJeor(profil);
  let caloriesKcal = der * profil.nap;
  let proteinesG = PROTEINES_G_PAR_KG * poidsDeReference(profil);
  let eauMl = profil.sexe === 'homme' ? EAU_HOMME_ML : EAU_FEMME_ML;

  if (profil.grossesse) {
    const trimestre = profil.grossesse.trimestre;
    caloriesKcal += MAJORATION_KCAL[trimestre];
    proteinesG += SUPPLEMENT_PROTEINES[trimestre];
    eauMl = EAU_GROSSESSE_ML;
  }

  return {
    derKcal: der,
    caloriesKcal,
    proteinesG,
    eauMl,
    calciumMg: CALCIUM_MG,
  };
}
