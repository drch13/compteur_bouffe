/** Types partagés de l'application. */

export type Sexe = 'femme' | 'homme';
export type Trimestre = 1 | 2 | 3;

/** Profil utilisateur saisi dans l'écran Paramètres. */
export interface Profil {
  sexe: Sexe;
  /** Âge en années. */
  age: number;
  /** Taille en cm. */
  tailleCm: number;
  /** Poids actuel en kg. */
  poidsKg: number;
  /** Poids d'avant grossesse en kg (utilisé pour les calculs pendant la grossesse). */
  poidsAvantGrossesseKg: number | null;
  /** Niveau d'activité physique (NAP/PAL EFSA) : 1,4 / 1,6 / 1,8 / 2,0. */
  nap: number;
  /** Grossesse en cours et trimestre, ou null. */
  grossesse: { trimestre: Trimestre } | null;
}

/** Besoins quotidiens calculés à partir du profil. */
export interface Besoins {
  /** Dépense énergétique de repos (Mifflin-St Jeor), en kcal/j. */
  derKcal: number;
  /** Objectif énergétique total de la journée, en kcal. */
  caloriesKcal: number;
  /** Objectif protéique, en g. */
  proteinesG: number;
  /** Objectif hydrique (eau totale), en mL. */
  eauMl: number;
  /** Objectif calcique, en mg. */
  calciumMg: number;
}

export type TypeRepas = 'petit-dejeuner' | 'dejeuner' | 'diner' | 'collation';

export const TYPES_REPAS: { cle: TypeRepas; libelle: string }[] = [
  { cle: 'petit-dejeuner', libelle: 'Petit-déjeuner' },
  { cle: 'dejeuner', libelle: 'Déjeuner' },
  { cle: 'diner', libelle: 'Dîner' },
  { cle: 'collation', libelle: 'Collation' },
];

/**
 * Une prise alimentaire enregistrée. Les nutriments sont figés au moment de la
 * saisie (instantané) pour que l'historique reste stable si la base d'aliments
 * évolue.
 */
export interface PriseAlimentaire {
  id: string;
  /** Date et heure de la prise, au format ISO. */
  dateHeure: string;
  typeRepas: TypeRepas;
  alimentCode: number;
  alimentNom: string;
  /** Quantité consommée, en grammes (convertie depuis les unités le cas échéant). */
  grammes: number;
  kcal: number;
  proteinesG: number;
  /** Eau apportée, en mL (1 g d'eau = 1 mL). */
  eauMl: number;
  calciumMg: number;
}

/** Cumul des apports sur une journée. */
export interface TotauxJour {
  kcal: number;
  proteinesG: number;
  eauMl: number;
  calciumMg: number;
}
