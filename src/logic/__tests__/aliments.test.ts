import { describe, expect, it } from 'vitest';
import {
  apportsPour,
  normaliser,
  rechercherAliments,
  unitesVersGrammes,
  type Aliment,
} from '../aliments';

const POMME: Aliment = {
  code: 13001,
  nom: 'Pomme, crue',
  groupe: 'fruits',
  kcal: 54,
  proteines: 0.4,
  eau: 85,
  calcium: 5,
  portion: 150,
  unite: { grammes: 150, singulier: 'pomme', pluriel: 'pommes' },
};

const EAU: Aliment = {
  code: 18066,
  nom: 'Eau du robinet',
  groupe: 'eaux',
  kcal: 0,
  proteines: 0,
  eau: 100,
  calcium: 7.13,
  portion: 220,
  unite: null,
};

const MYSTERE: Aliment = {
  code: 99999,
  nom: 'Préparation inconnue',
  groupe: null,
  kcal: null,
  proteines: null,
  eau: null,
  calcium: null,
  portion: null,
  unite: null,
};

describe('normaliser', () => {
  it('ignore les accents, la casse et la ligature œ', () => {
    expect(normaliser('Œuf dur, à la coque')).toBe('oeuf dur a la coque');
    expect(normaliser('Épinards')).toBe('epinards');
  });
});

describe('rechercherAliments', () => {
  const base = [POMME, EAU, MYSTERE];

  it('retourne une liste vide pour une requête vide', () => {
    expect(rechercherAliments(base, '')).toEqual([]);
    expect(rechercherAliments(base, '   ')).toEqual([]);
  });

  it('trouve un aliment sans saisir les accents', () => {
    const r = rechercherAliments(base, 'pomme');
    expect(r.map((a) => a.code)).toContain(13001);
  });

  it('exige la présence de tous les mots de la requête', () => {
    expect(rechercherAliments(base, 'pomme robinet')).toEqual([]);
    expect(rechercherAliments(base, 'eau robinet').map((a) => a.code)).toEqual([18066]);
  });

  it('privilégie les correspondances en début de nom', () => {
    const base2 = [
      { ...POMME, code: 1, nom: 'Compote de pomme' },
      { ...POMME, code: 2, nom: 'Pomme, crue' },
    ];
    expect(rechercherAliments(base2, 'pomme')[0].code).toBe(2);
  });
});

describe('apportsPour', () => {
  it('calcule les apports au prorata des grammes (150 g de pomme)', () => {
    const a = apportsPour(POMME, 150);
    expect(a.kcal).toBeCloseTo(81, 5);
    expect(a.proteinesG).toBeCloseTo(0.6, 5);
    expect(a.eauMl).toBeCloseTo(127.5, 5);
    expect(a.calciumMg).toBeCloseTo(7.5, 5);
  });

  it('convertit les grammes d’eau en mL (250 g d’eau du robinet → 250 mL)', () => {
    expect(apportsPour(EAU, 250).eauMl).toBeCloseTo(250, 5);
  });

  it('compte à zéro les valeurs non renseignées (null)', () => {
    expect(apportsPour(MYSTERE, 100)).toEqual({ kcal: 0, proteinesG: 0, eauMl: 0, calciumMg: 0 });
  });
});

describe('unitesVersGrammes', () => {
  it('convertit les unités en grammes (2 pommes → 300 g)', () => {
    expect(unitesVersGrammes(POMME, 2)).toBe(300);
  });

  it('retourne 0 si l’aliment ne se compte pas à l’unité', () => {
    expect(unitesVersGrammes(EAU, 2)).toBe(0);
  });
});
