/**
 * Persistance locale sur l'appareil, via le magasin clé-valeur d'expo-sqlite
 * (inclus dans Expo Go). Deux clés : le profil et la liste des prises.
 */
import Storage from 'expo-sqlite/kv-store';
import type { Profil, PriseAlimentaire } from '@/logic/types';

const CLE_PROFIL = 'profil:v1';
const CLE_PRISES = 'prises:v1';

export async function chargerProfil(): Promise<Profil | null> {
  const brut = await Storage.getItem(CLE_PROFIL);
  if (!brut) return null;
  try {
    return JSON.parse(brut) as Profil;
  } catch {
    return null;
  }
}

export async function sauvegarderProfil(profil: Profil): Promise<void> {
  await Storage.setItem(CLE_PROFIL, JSON.stringify(profil));
}

export async function chargerPrises(): Promise<PriseAlimentaire[]> {
  const brut = await Storage.getItem(CLE_PRISES);
  if (!brut) return [];
  try {
    const parse = JSON.parse(brut);
    return Array.isArray(parse) ? (parse as PriseAlimentaire[]) : [];
  } catch {
    return [];
  }
}

export async function sauvegarderPrises(prises: PriseAlimentaire[]): Promise<void> {
  await Storage.setItem(CLE_PRISES, JSON.stringify(prises));
}
