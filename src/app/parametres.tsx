import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { calculerBesoins } from '@/logic/besoins';
import type { Profil, Sexe, Trimestre } from '@/logic/types';
import { useApp } from '@/store/AppContext';
import { formaterDecimal, formaterEntier, parserNombreFr } from '@/ui/format';

const NAP_OPTIONS = [
  { valeur: 1.4, libelle: 'Sédentaire', detail: 'peu actif' },
  { valeur: 1.6, libelle: 'Modérément actif', detail: 'activité modérée' },
  { valeur: 1.8, libelle: 'Actif', detail: 'activité soutenue' },
  { valeur: 2.0, libelle: 'Très actif', detail: 'activité intense' },
];

const PROFIL_DEFAUT: Profil = {
  sexe: 'femme',
  age: 30,
  tailleCm: 165,
  poidsKg: 60,
  poidsAvantGrossesseKg: null,
  nap: 1.6,
  grossesse: null,
};

/** Écran Paramètres : profil utilisateur et aperçu des besoins calculés. */
export default function Parametres() {
  const { profil, enregistrerProfil } = useApp();
  const source = profil ?? PROFIL_DEFAUT;

  const [sexe, setSexe] = useState<Sexe>(source.sexe);
  const [age, setAge] = useState(String(source.age));
  const [taille, setTaille] = useState(String(source.tailleCm));
  const [poids, setPoids] = useState(String(source.poidsKg).replace('.', ','));
  const [enceinte, setEnceinte] = useState(source.grossesse !== null);
  const [trimestre, setTrimestre] = useState<Trimestre>(source.grossesse?.trimestre ?? 1);
  const [poidsAvant, setPoidsAvant] = useState(
    source.poidsAvantGrossesseKg != null ? String(source.poidsAvantGrossesseKg).replace('.', ',') : '',
  );
  const [nap, setNap] = useState(source.nap);
  const [erreur, setErreur] = useState<string | null>(null);

  /** Profil construit à partir de la saisie courante, null si incomplète. */
  const profilCourant = useMemo<Profil | null>(() => {
    const a = parserNombreFr(age);
    const t = parserNombreFr(taille);
    const p = parserNombreFr(poids);
    if (!Number.isFinite(a) || !Number.isFinite(t) || !Number.isFinite(p)) return null;
    const pa = parserNombreFr(poidsAvant);
    return {
      sexe,
      age: a,
      tailleCm: t,
      poidsKg: p,
      poidsAvantGrossesseKg: enceinte && Number.isFinite(pa) ? pa : null,
      nap,
      grossesse: enceinte ? { trimestre } : null,
    };
  }, [sexe, age, taille, poids, enceinte, trimestre, poidsAvant, nap]);

  const besoins = profilCourant ? calculerBesoins(profilCourant) : null;

  const sauvegarder = async () => {
    if (!profilCourant) {
      setErreur('Veuillez renseigner un âge, une taille et un poids valides.');
      return;
    }
    if (profilCourant.age < 1 || profilCourant.age > 120) {
      setErreur("L'âge doit être compris entre 1 et 120 ans.");
      return;
    }
    if (profilCourant.tailleCm < 100 || profilCourant.tailleCm > 250) {
      setErreur('La taille doit être comprise entre 100 et 250 cm.');
      return;
    }
    if (profilCourant.poidsKg < 30 || profilCourant.poidsKg > 300) {
      setErreur('Le poids doit être compris entre 30 et 300 kg.');
      return;
    }
    await enregistrerProfil(profilCourant);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.ecran}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.contenu} keyboardShouldPersistTaps="handled">
        <Text style={styles.section}>Vous</Text>

        <View style={styles.ligneChoix}>
          {(['femme', 'homme'] as Sexe[]).map((s) => (
            <Pressable
              key={s}
              style={[styles.choix, sexe === s && styles.choixActif]}
              onPress={() => setSexe(s)}>
              <Text style={[styles.choixTexte, sexe === s && styles.choixTexteActif]}>
                {s === 'femme' ? 'Femme' : 'Homme'}
              </Text>
            </Pressable>
          ))}
        </View>

        <Champ label="Âge (années)" valeur={age} onChange={setAge} clavier="number-pad" />
        <Champ label="Taille (cm)" valeur={taille} onChange={setTaille} clavier="number-pad" />
        <Champ
          label="Poids actuel (kg)"
          valeur={poids}
          onChange={setPoids}
          clavier="decimal-pad"
        />

        <Text style={styles.section}>Activité physique (NAP)</Text>
        <Text style={styles.aide}>
          Niveau d&apos;activité habituel sur 24 h (valeurs EFSA). Le NAP multiplie votre
          métabolisme de repos pour estimer la dépense totale.
        </Text>
        {NAP_OPTIONS.map((option) => (
          <Pressable
            key={option.valeur}
            style={[styles.optionNap, nap === option.valeur && styles.choixActif]}
            onPress={() => setNap(option.valeur)}>
            <Text style={[styles.optionNapTexte, nap === option.valeur && styles.choixTexteActif]}>
              {option.valeur.toFixed(1).replace('.', ',')} — {option.libelle}
            </Text>
            <Text style={styles.optionNapDetail}>{option.detail}</Text>
          </Pressable>
        ))}

        <Text style={styles.section}>Grossesse</Text>
        <View style={styles.ligneSwitch}>
          <Text style={styles.labelSwitch}>Je suis enceinte</Text>
          <Switch value={enceinte} onValueChange={setEnceinte} />
        </View>
        {enceinte && (
          <>
            <Text style={styles.aide}>Trimestre de grossesse :</Text>
            <View style={styles.ligneChoix}>
              {([1, 2, 3] as Trimestre[]).map((t) => (
                <Pressable
                  key={t}
                  style={[styles.choix, trimestre === t && styles.choixActif]}
                  onPress={() => setTrimestre(t)}>
                  <Text style={[styles.choixTexte, trimestre === t && styles.choixTexteActif]}>
                    {t}
                    {t === 1 ? 'er' : 'e'}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Champ
              label="Poids d'avant grossesse (kg, facultatif)"
              valeur={poidsAvant}
              onChange={setPoidsAvant}
              clavier="decimal-pad"
              aide="Utilisé pour les calculs pendant la grossesse (recommandation EFSA). Si vide, le poids actuel est utilisé."
            />
          </>
        )}

        <Text style={styles.section}>Vos besoins estimés</Text>
        {besoins ? (
          <View style={styles.apercu}>
            <LigneApercu label="Métabolisme de repos (Mifflin-St Jeor)" valeur={`${formaterEntier(besoins.derKcal)} kcal/j`} />
            <LigneApercu label="Calories" valeur={`${formaterEntier(besoins.caloriesKcal)} kcal/j`} />
            <LigneApercu label="Protéines" valeur={`${formaterDecimal(besoins.proteinesG)} g/j`} />
            <LigneApercu label="Eau totale" valeur={`${formaterEntier(besoins.eauMl)} mL/j`} />
            <LigneApercu label="Calcium" valeur={`${formaterEntier(besoins.calciumMg)} mg/j`} />
          </View>
        ) : (
          <Text style={styles.aide}>Renseignez âge, taille et poids pour voir le calcul.</Text>
        )}
        <Text style={styles.note}>
          Estimations indicatives basées sur Mifflin-St Jeor et les références EFSA/ANSES
          (majorations de grossesse : +70/+260/+500 kcal, protéines 0,83 g/kg + 1/9/28 g,
          eau 2,3 L, calcium 950 mg). Ces valeurs ne remplacent pas l&apos;avis d&apos;un
          médecin, d&apos;une sage-femme ou d&apos;un diététicien.
        </Text>

        {erreur && <Text style={styles.erreur}>{erreur}</Text>}

        <Pressable style={styles.boutonPrimaire} onPress={() => void sauvegarder()}>
          <Text style={styles.boutonPrimaireTexte}>Enregistrer</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Champ({
  label,
  valeur,
  onChange,
  clavier,
  aide,
}: {
  label: string;
  valeur: string;
  onChange: (v: string) => void;
  clavier: 'number-pad' | 'decimal-pad';
  aide?: string;
}) {
  return (
    <View style={styles.champ}>
      <Text style={styles.labelChamp}>{label}</Text>
      <TextInput
        style={styles.saisie}
        value={valeur}
        onChangeText={onChange}
        keyboardType={clavier}
        inputMode={clavier === 'decimal-pad' ? 'decimal' : 'numeric'}
      />
      {aide && <Text style={styles.aide}>{aide}</Text>}
    </View>
  );
}

function LigneApercu({ label, valeur }: { label: string; valeur: string }) {
  return (
    <View style={styles.ligneApercu}>
      <Text style={styles.labelApercu}>{label}</Text>
      <Text style={styles.valeurApercu}>{valeur}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contenu: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2933',
    marginTop: 18,
    marginBottom: 10,
  },
  aide: {
    fontSize: 13,
    color: '#7B8794',
    marginBottom: 8,
    lineHeight: 19,
  },
  ligneChoix: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  choix: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#C3CEDA',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  choixActif: {
    borderColor: '#3E7CB1',
    backgroundColor: '#E8F1F8',
  },
  choixTexte: {
    fontSize: 16,
    color: '#1F2933',
  },
  choixTexteActif: {
    color: '#2C5F8A',
    fontWeight: '700',
  },
  champ: {
    marginBottom: 14,
  },
  labelChamp: {
    fontSize: 15,
    color: '#1F2933',
    marginBottom: 4,
  },
  saisie: {
    borderWidth: 1.5,
    borderColor: '#C3CEDA',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1F2933',
    backgroundColor: '#FFFFFF',
  },
  optionNap: {
    borderWidth: 1.5,
    borderColor: '#C3CEDA',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  optionNapTexte: {
    fontSize: 16,
    color: '#1F2933',
  },
  optionNapDetail: {
    fontSize: 13,
    color: '#7B8794',
    marginTop: 2,
  },
  ligneSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  labelSwitch: {
    fontSize: 16,
    color: '#1F2933',
  },
  apercu: {
    borderWidth: 1,
    borderColor: '#C3CEDA',
    borderRadius: 10,
    padding: 14,
    backgroundColor: '#F5F8FA',
  },
  ligneApercu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  labelApercu: {
    fontSize: 15,
    color: '#52606D',
    flex: 1,
    paddingRight: 8,
  },
  valeurApercu: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2933',
    fontVariant: ['tabular-nums'],
  },
  note: {
    fontSize: 12,
    color: '#7B8794',
    lineHeight: 18,
    marginTop: 12,
    fontStyle: 'italic',
  },
  erreur: {
    color: '#B3261E',
    fontSize: 14,
    marginTop: 12,
  },
  boutonPrimaire: {
    backgroundColor: '#3E7CB1',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  boutonPrimaireTexte: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
});
