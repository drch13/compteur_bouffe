/** Helpers de dates, en heure locale de l'appareil. */

/** Clé de jour « AAAA-MM-JJ » en heure locale (utilisée pour regrouper les prises). */
export function cleDate(d: Date): string {
  const annee = d.getFullYear();
  const mois = String(d.getMonth() + 1).padStart(2, '0');
  const jour = String(d.getDate()).padStart(2, '0');
  return `${annee}-${mois}-${jour}`;
}

/** Clé de jour d'une date ISO. */
export function cleDateIso(iso: string): string {
  return cleDate(new Date(iso));
}

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

/** « lundi 28 décembre » à partir d'une clé « AAAA-MM-JJ ». */
export function formaterDateLongue(cle: string): string {
  const [annee, mois, jour] = cle.split('-').map(Number);
  const d = new Date(annee, mois - 1, jour);
  return `${JOURS[d.getDay()]} ${jour} ${MOIS[mois - 1]}`;
}

/** « 28/12/2026 » à partir d'une clé « AAAA-MM-JJ ». */
export function formaterDateCourte(cle: string): string {
  const [annee, mois, jour] = cle.split('-');
  return `${jour}/${mois}/${annee}`;
}

/** « 14:35 » à partir d'une date ISO. */
export function formaterHeure(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** Vrai si la clé de jour correspond à aujourd'hui (heure locale). */
export function estAujourdhui(cle: string): boolean {
  return cle === cleDate(new Date());
}

/** Libellé relatif : « Aujourd'hui », « Hier », sinon la date longue. */
export function libelleJour(cle: string): string {
  if (estAujourdhui(cle)) return "Aujourd'hui";
  const hier = new Date();
  hier.setDate(hier.getDate() - 1);
  if (cle === cleDate(hier)) return 'Hier';
  return formaterDateLongue(cle);
}
