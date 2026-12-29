import { describe, expect, it } from 'vitest';
import { calculerBesoins, derMifflinStJeor, poidsDeReference } from '../besoins';
import type { Profil } from '../types';

/** Femme de 30 ans, 60 kg, 165 cm, NAP 1,6 — exemple du document Mifflin-St Jeor. */
const PROFIL_FEMME: Profil = {
  sexe: 'femme',
  age: 30,
  tailleCm: 165,
  poidsKg: 60,
  poidsAvantGrossesseKg: null,
  nap: 1.6,
  grossesse: null,
};

describe('derMifflinStJeor', () => {
  it('retrouve l’exemple du document : femme 30 ans, 60 kg, 165 cm → 1320,25 kcal/j', () => {
    expect(derMifflinStJeor(PROFIL_FEMME)).toBeCloseTo(1320.25, 5);
  });

  it('applique la constante +5 pour un homme, −161 pour une femme', () => {
    const homme: Profil = { ...PROFIL_FEMME, sexe: 'homme' };
    // 10×60 + 6,25×165 − 5×30 + 5 = 1486,25
    expect(derMifflinStJeor(homme)).toBeCloseTo(1486.25, 5);
    expect(derMifflinStJeor(homme) - derMifflinStJeor(PROFIL_FEMME)).toBeCloseTo(166, 5);
  });
});

describe('calculerBesoins — énergie', () => {
  it('multiplie la DER par le NAP (1320,25 × 1,6 = 2112,4 kcal)', () => {
    const b = calculerBesoins(PROFIL_FEMME);
    expect(b.caloriesKcal).toBeCloseTo(2112.4, 5);
    expect(b.derKcal).toBeCloseTo(1320.25, 5);
  });

  it('respecte les valeurs NAP EFSA : 1,4 → 1848 kcal (exemple du document)', () => {
    const b = calculerBesoins({ ...PROFIL_FEMME, nap: 1.4 });
    expect(b.caloriesKcal).toBeCloseTo(1848.35, 5);
  });

  it.each([
    [1, 70],
    [2, 260],
    [3, 500],
  ] as const)('ajoute +%i kcal au %ier trimestre de grossesse', (trimestre, majoration) => {
    const sans = calculerBesoins(PROFIL_FEMME);
    const avec = calculerBesoins({
      ...PROFIL_FEMME,
      poidsAvantGrossesseKg: PROFIL_FEMME.poidsKg,
      grossesse: { trimestre },
    });
    expect(avec.caloriesKcal - sans.caloriesKcal).toBeCloseTo(majoration, 5);
  });

  it('utilise le poids d’avant grossesse pendant la grossesse', () => {
    const profil: Profil = {
      ...PROFIL_FEMME,
      poidsKg: 70, // poids actuel
      poidsAvantGrossesseKg: 58.5,
      grossesse: { trimestre: 2 },
    };
    expect(poidsDeReference(profil)).toBe(58.5);
    // DER calculée avec 58,5 kg : 10×58,5 + 6,25×165 − 5×30 − 161 = 1305,25
    expect(derMifflinStJeor(profil)).toBeCloseTo(1305.25, 5);
  });
});

describe('calculerBesoins — protéines', () => {
  it('applique 0,83 g/kg/j (58,5 kg → 48,555 g, exemple du document)', () => {
    const b = calculerBesoins({ ...PROFIL_FEMME, poidsKg: 58.5 });
    expect(b.proteinesG).toBeCloseTo(48.555, 5);
  });

  it.each([
    [1, 1],
    [2, 9],
    [3, 28],
  ] as const)('ajoute +%i g au %ier trimestre', (trimestre, supplement) => {
    const sans = calculerBesoins({ ...PROFIL_FEMME, poidsKg: 58.5 });
    const avec = calculerBesoins({
      ...PROFIL_FEMME,
      poidsKg: 58.5,
      poidsAvantGrossesseKg: 58.5,
      grossesse: { trimestre },
    });
    expect(avec.proteinesG - sans.proteinesG).toBeCloseTo(supplement, 5);
  });

  it('3e trimestre avec 58,5 kg : 48,555 + 28 = 76,555 g (document : 76,6 g)', () => {
    const b = calculerBesoins({
      ...PROFIL_FEMME,
      poidsKg: 58.5,
      poidsAvantGrossesseKg: 58.5,
      grossesse: { trimestre: 3 },
    });
    expect(b.proteinesG).toBeCloseTo(76.555, 5);
  });
});

describe('calculerBesoins — eau et calcium', () => {
  it('2,0 L/j pour une femme, 2,5 L/j pour un homme', () => {
    expect(calculerBesoins(PROFIL_FEMME).eauMl).toBe(2000);
    expect(calculerBesoins({ ...PROFIL_FEMME, sexe: 'homme' }).eauMl).toBe(2500);
  });

  it('2,3 L/j pendant la grossesse, quel que soit le trimestre', () => {
    for (const trimestre of [1, 2, 3] as const) {
      const b = calculerBesoins({ ...PROFIL_FEMME, grossesse: { trimestre } });
      expect(b.eauMl).toBe(2300);
    }
  });

  it('950 mg/j de calcium (ANC ANSES adulte)', () => {
    expect(calculerBesoins(PROFIL_FEMME).calciumMg).toBe(950);
  });
});
