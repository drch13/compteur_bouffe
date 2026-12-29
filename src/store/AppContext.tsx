/**
 * Contexte global : profil, besoins calculés et prises alimentaires,
 * chargés au démarrage et persistés à chaque modification.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { calculerBesoins } from '@/logic/besoins';
import type { Besoins, Profil, PriseAlimentaire } from '@/logic/types';
import { chargerProfil, chargerPrises, sauvegarderProfil, sauvegarderPrises } from './stockage';

interface EtatApp {
  /** Vrai une fois le stockage local relu. */
  pret: boolean;
  profil: Profil | null;
  /** Besoins dérivés du profil, null si le profil n'est pas renseigné. */
  besoins: Besoins | null;
  prises: PriseAlimentaire[];
  enregistrerProfil: (profil: Profil) => Promise<void>;
  ajouterPrise: (prise: PriseAlimentaire) => Promise<void>;
  supprimerPrise: (id: string) => Promise<void>;
}

const Contexte = createContext<EtatApp | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [pret, setPret] = useState(false);
  const [profil, setProfil] = useState<Profil | null>(null);
  const [prises, setPrises] = useState<PriseAlimentaire[]>([]);

  useEffect(() => {
    let actif = true;
    (async () => {
      const [p, pr] = await Promise.all([chargerProfil(), chargerPrises()]);
      if (!actif) return;
      setProfil(p);
      setPrises(pr);
      setPret(true);
    })();
    return () => {
      actif = false;
    };
  }, []);

  const besoins = useMemo(() => (profil ? calculerBesoins(profil) : null), [profil]);

  const enregistrerProfil = useCallback(async (p: Profil) => {
    await sauvegarderProfil(p);
    setProfil(p);
  }, []);

  const ajouterPrise = useCallback(
    async (prise: PriseAlimentaire) => {
      const nouvelles = [...prises, prise];
      setPrises(nouvelles);
      await sauvegarderPrises(nouvelles);
    },
    [prises],
  );

  const supprimerPrise = useCallback(
    async (id: string) => {
      const nouvelles = prises.filter((p) => p.id !== id);
      setPrises(nouvelles);
      await sauvegarderPrises(nouvelles);
    },
    [prises],
  );

  const valeur = useMemo<EtatApp>(
    () => ({
      pret,
      profil,
      besoins,
      prises,
      enregistrerProfil,
      ajouterPrise,
      supprimerPrise,
    }),
    [pret, profil, besoins, prises, enregistrerProfil, ajouterPrise, supprimerPrise],
  );

  return <Contexte.Provider value={valeur}>{children}</Contexte.Provider>;
}

export function useApp(): EtatApp {
  const etat = useContext(Contexte);
  if (!etat) throw new Error('useApp doit être utilisé dans un AppProvider');
  return etat;
}

/** Identifiant unique pour une nouvelle prise. */
export function nouvelId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
