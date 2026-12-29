import { describe, expect, it } from 'vitest';
import { cleDate, cleDateIso, estAujourdhui, formaterDateCourte, formaterDateLongue, formaterHeure, libelleJour } from '../dates';

describe('cleDate', () => {
  it('formate en AAAA-MM-JJ en heure locale', () => {
    expect(cleDate(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05');
    expect(cleDate(new Date(2026, 11, 28, 0, 5))).toBe('2026-12-28');
  });

  it('fait le aller-retour avec une date ISO', () => {
    const d = new Date(2026, 11, 28, 14, 35);
    expect(cleDateIso(d.toISOString())).toBe('2026-12-28');
  });
});

describe('formatage', () => {
  it('affiche la date longue en français', () => {
    expect(formaterDateLongue('2026-12-28')).toBe('lundi 28 décembre');
  });

  it('affiche la date courte', () => {
    expect(formaterDateCourte('2026-12-28')).toBe('28/12/2026');
  });

  it('affiche l’heure HH:MM', () => {
    const d = new Date(2026, 11, 28, 9, 5);
    expect(formaterHeure(d.toISOString())).toBe('09:05');
  });
});

describe('libelleJour', () => {
  it('dit « Aujourd’hui » pour le jour courant', () => {
    expect(libelleJour(cleDate(new Date()))).toBe("Aujourd'hui");
    expect(estAujourdhui(cleDate(new Date()))).toBe(true);
  });

  it('dit « Hier » pour la veille', () => {
    const hier = new Date();
    hier.setDate(hier.getDate() - 1);
    expect(libelleJour(cleDate(hier))).toBe('Hier');
  });

  it('affiche la date longue sinon', () => {
    expect(libelleJour('2020-01-15')).toBe('mercredi 15 janvier');
  });
});
