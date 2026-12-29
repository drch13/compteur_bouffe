import { describe, expect, it } from 'vitest';
import { additionner, joursAvecPrises, parTypeRepas, prisesDuJour, totauxDuJour } from '../totaux';
import type { PriseAlimentaire } from '../types';

function prise(partiel: Partial<PriseAlimentaire>): PriseAlimentaire {
  return {
    id: partiel.id ?? Math.random().toString(36).slice(2),
    dateHeure: partiel.dateHeure ?? new Date(2026, 11, 28, 12, 0).toISOString(),
    typeRepas: partiel.typeRepas ?? 'dejeuner',
    alimentCode: partiel.alimentCode ?? 1,
    alimentNom: partiel.alimentNom ?? 'Aliment test',
    grammes: partiel.grammes ?? 100,
    kcal: partiel.kcal ?? 0,
    proteinesG: partiel.proteinesG ?? 0,
    eauMl: partiel.eauMl ?? 0,
    calciumMg: partiel.calciumMg ?? 0,
  };
}

describe('additionner', () => {
  it('cumule les quatre nutriments', () => {
    const totaux = additionner([
      prise({ kcal: 200, proteinesG: 10, eauMl: 250, calciumMg: 100 }),
      prise({ kcal: 300, proteinesG: 15, eauMl: 150, calciumMg: 50 }),
    ]);
    expect(totaux).toEqual({ kcal: 500, proteinesG: 25, eauMl: 400, calciumMg: 150 });
  });

  it('retourne des zéros pour une liste vide', () => {
    expect(additionner([])).toEqual({ kcal: 0, proteinesG: 0, eauMl: 0, calciumMg: 0 });
  });
});

describe('prisesDuJour / totauxDuJour', () => {
  const prises = [
    prise({ id: 'a', dateHeure: new Date(2026, 11, 28, 8, 0).toISOString(), kcal: 100 }),
    prise({ id: 'b', dateHeure: new Date(2026, 11, 28, 20, 0).toISOString(), kcal: 200 }),
    prise({ id: 'c', dateHeure: new Date(2026, 11, 27, 12, 0).toISOString(), kcal: 400 }),
  ];

  it('ne garde que les prises du jour demandé (heure locale)', () => {
    const du28 = prisesDuJour(prises, '2026-12-28');
    expect(du28.map((p) => p.id).sort()).toEqual(['a', 'b']);
    expect(totauxDuJour(prises, '2026-12-28').kcal).toBe(300);
    expect(totauxDuJour(prises, '2026-12-27').kcal).toBe(400);
    expect(totauxDuJour(prises, '2026-12-26').kcal).toBe(0);
  });
});

describe('parTypeRepas', () => {
  it('regroupe par type de repas dans l’ordre de la journée et ignore les vides', () => {
    const groupes = parTypeRepas([
      prise({ id: '1', typeRepas: 'diner', dateHeure: new Date(2026, 11, 28, 20, 0).toISOString() }),
      prise({ id: '2', typeRepas: 'petit-dejeuner', dateHeure: new Date(2026, 11, 28, 8, 0).toISOString() }),
      prise({ id: '3', typeRepas: 'diner', dateHeure: new Date(2026, 11, 28, 19, 0).toISOString() }),
    ]);
    expect(groupes.map((g) => g.type)).toEqual(['petit-dejeuner', 'diner']);
    expect(groupes[1].prises.map((p) => p.id)).toEqual(['3', '1']); // triées par heure
  });
});

describe('joursAvecPrises', () => {
  it('liste les jours du plus récent au plus ancien, sans doublon', () => {
    const jours = joursAvecPrises([
      prise({ dateHeure: new Date(2026, 11, 27, 12, 0).toISOString() }),
      prise({ dateHeure: new Date(2026, 11, 28, 8, 0).toISOString() }),
      prise({ dateHeure: new Date(2026, 11, 28, 20, 0).toISOString() }),
    ]);
    expect(jours).toEqual(['2026-12-28', '2026-12-27']);
  });
});
