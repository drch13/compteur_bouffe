/** Formatage des valeurs nutritionnelles pour l'affichage (virgule française). */

/** Arrondit à l'entier le plus proche : « 1 840 ». */
export function formaterEntier(v: number): string {
  return String(Math.round(v));
}

/** Une décimale si nécessaire, virgule française : « 48,6 ». */
export function formaterDecimal(v: number): string {
  const arrondi = Math.round(v * 10) / 10;
  return (Number.isInteger(arrondi) ? String(arrondi) : arrondi.toFixed(1)).replace('.', ',');
}

/** Parse une saisie numérique française (« 58,5 » ou « 58.5 ») ; NaN si invalide. */
export function parserNombreFr(s: string): number {
  const nettoye = s.trim().replace(',', '.').replace(/\s/g, '');
  if (!nettoye) return NaN;
  return Number(nettoye);
}
