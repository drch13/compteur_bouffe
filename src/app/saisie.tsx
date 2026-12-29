import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ALIMENTS } from '@/data/aliments';
import {
  apportsPour,
  rechercherAliments,
  unitesVersGrammes,
  type Aliment,
} from '@/logic/aliments';
import { formaterDateCourte, formaterHeure, cleDate } from '@/logic/dates';
import { TYPES_REPAS, type PriseAlimentaire, type TypeRepas } from '@/logic/types';
import { nouvelId, useApp } from '@/store/AppContext';
import { formaterDecimal, formaterEntier, parserNombreFr } from '@/ui/format';

/** Type de repas suggéré selon l'heure de la journée. */
function typeRepasParDefaut(heure: number): TypeRepas {
  if (heure < 11) return 'petit-dejeuner';
  if (heure < 15) return 'dejeuner';
  if (heure < 18) return 'collation';
  return 'diner';
}

/** Écran de saisie : repas, date/heure, aliment (recherche CIQUAL) et portion. */
export default function Saisie() {
  const { ajouterPrise } = useApp();

  const [typeRepas, setTypeRepas] = useState<TypeRepas>(() =>
    typeRepasParDefaut(new Date().getHours()),
  );
  const [dateHeure, setDateHeure] = useState(() => new Date());
  const [modePicker, setModePicker] = useState<'date' | 'time' | null>(null);

  const [requete, setRequete] = useState('');
  const [aliment, setAliment] = useState<Aliment | null>(null);
  const [modePortion, setModePortion] = useState<'grammes' | 'unites'>('grammes');
  const [quantite, setQuantite] = useState('');
  const [erreur, setErreur] = useState<string | null>(null);

  const resultats = useMemo(
    () => (aliment ? [] : rechercherAliments(ALIMENTS, requete, 15)),
    [requete, aliment],
  );

  /** Quantité convertie en grammes, null si la saisie est invalide. */
  const grammes = useMemo(() => {
    if (!aliment) return null;
    const q = parserNombreFr(quantite);
    if (!Number.isFinite(q) || q <= 0) return null;
    const g = modePortion === 'grammes' ? q : unitesVersGrammes(aliment, q);
    if (g <= 0 || g > 5000) return null;
    return g;
  }, [aliment, quantite, modePortion]);

  const apports = aliment && grammes != null ? apportsPour(aliment, grammes) : null;

  const selectionner = (a: Aliment) => {
    setAliment(a);
    setRequete('');
    setErreur(null);
    if (a.unite) {
      setModePortion('unites');
      setQuantite('1');
    } else {
      setModePortion('grammes');
      setQuantite(String(a.portion ?? 100));
    }
  };

  const surChangementPicker = (event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === 'android') setModePicker(null);
    if (event.type !== 'set' || !date || !modePicker) return;
    const nouvelle = new Date(dateHeure);
    if (modePicker === 'date') {
      nouvelle.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
    } else {
      nouvelle.setHours(date.getHours(), date.getMinutes());
    }
    setDateHeure(nouvelle);
  };

  const valider = async () => {
    if (!aliment || grammes == null || !apports) {
      setErreur('Choisissez un aliment et une quantité valide.');
      return;
    }
    const prise: PriseAlimentaire = {
      id: nouvelId(),
      dateHeure: dateHeure.toISOString(),
      typeRepas,
      alimentCode: aliment.code,
      alimentNom: aliment.nom,
      grammes,
      kcal: apports.kcal,
      proteinesG: apports.proteinesG,
      eauMl: apports.eauMl,
      calciumMg: apports.calciumMg,
    };
    await ajouterPrise(prise);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.ecran}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.contenu} keyboardShouldPersistTaps="handled">
        <Text style={styles.section}>Repas</Text>
        <View style={styles.ligneChoix}>
          {TYPES_REPAS.map((t) => (
            <Pressable
              key={t.cle}
              style={[styles.choix, typeRepas === t.cle && styles.choixActif]}
              onPress={() => setTypeRepas(t.cle)}>
              <Text style={[styles.choixTexte, typeRepas === t.cle && styles.choixTexteActif]}>
                {t.libelle}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.section}>Date et heure</Text>
        <View style={styles.ligneChoix}>
          <Pressable style={styles.boutonDate} onPress={() => setModePicker('date')}>
            <Text style={styles.boutonDateTexte}>{formaterDateCourte(cleDate(dateHeure))}</Text>
          </Pressable>
          <Pressable style={styles.boutonDate} onPress={() => setModePicker('time')}>
            <Text style={styles.boutonDateTexte}>{formaterHeure(dateHeure.toISOString())}</Text>
          </Pressable>
        </View>
        {modePicker && (
          <View style={styles.picker}>
            <DateTimePicker
              value={dateHeure}
              mode={modePicker}
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={surChangementPicker}
            />
            {Platform.OS === 'ios' && (
              <Pressable style={styles.boutonOk} onPress={() => setModePicker(null)}>
                <Text style={styles.boutonOkTexte}>OK</Text>
              </Pressable>
            )}
          </View>
        )}

        <Text style={styles.section}>Aliment</Text>
        <TextInput
          style={styles.saisie}
          value={requete}
          onChangeText={setRequete}
          placeholder="Rechercher (ex. : œuf, pomme, lait…)"
          placeholderTextColor="#9AA5B1"
          autoCorrect={false}
        />
        {resultats.length > 0 && (
          <View style={styles.resultats}>
            {resultats.map((a) => (
              <Pressable key={a.code} style={styles.resultat} onPress={() => selectionner(a)}>
                <Text style={styles.resultatNom}>{a.nom}</Text>
                {a.groupe && <Text style={styles.resultatGroupe}>{a.groupe}</Text>}
              </Pressable>
            ))}
          </View>
        )}
        {requete.trim().length > 0 && !aliment && resultats.length === 0 && (
          <Text style={styles.aide}>Aucun aliment trouvé. Essayez un autre mot.</Text>
        )}

        {aliment && (
          <View style={styles.carte}>
            <View style={styles.carteEntete}>
              <Text style={styles.carteNom}>{aliment.nom}</Text>
              <Pressable onPress={() => setAliment(null)} hitSlop={8}>
                <Text style={styles.carteChanger}>Changer</Text>
              </Pressable>
            </View>
            {aliment.groupe && <Text style={styles.resultatGroupe}>{aliment.groupe}</Text>}

            {aliment.unite && (
              <View style={[styles.ligneChoix, styles.margeHaut]}>
                {(['grammes', 'unites'] as const).map((m) => (
                  <Pressable
                    key={m}
                    style={[styles.choix, modePortion === m && styles.choixActif]}
                    onPress={() => {
                      setModePortion(m);
                      setQuantite(m === 'unites' ? '1' : String(aliment.portion ?? 100));
                    }}>
                    <Text style={[styles.choixTexte, modePortion === m && styles.choixTexteActif]}>
                      {m === 'grammes' ? 'Grammes' : `Unités (${aliment.unite?.singulier})`}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Text style={styles.labelChamp}>
              Quantité {modePortion === 'grammes' ? '(g)' : `(${aliment.unite?.pluriel ?? 'unités'})`}
            </Text>
            <TextInput
              style={styles.saisie}
              value={quantite}
              onChangeText={setQuantite}
              keyboardType="decimal-pad"
              inputMode="decimal"
            />
            {grammes != null && modePortion === 'unites' && (
              <Text style={styles.aide}>= {formaterEntier(grammes)} g</Text>
            )}

            {apports && grammes != null && (
              <View style={styles.apercu}>
                <Text style={styles.apercuTexte}>
                  ≈ {formaterEntier(apports.kcal)} kcal ·{' '}
                  {formaterDecimal(apports.proteinesG)} g de protéines ·{' '}
                  {formaterEntier(apports.eauMl)} mL d&apos;eau ·{' '}
                  {formaterEntier(apports.calciumMg)} mg de calcium
                </Text>
                <Text style={styles.aide}>
                  Pour {formaterEntier(grammes)} g (valeurs CIQUAL pour 100 g).
                </Text>
              </View>
            )}
          </View>
        )}

        {erreur && <Text style={styles.erreur}>{erreur}</Text>}

        <Pressable
          style={[styles.boutonPrimaire, (!aliment || grammes == null) && styles.boutonDesactive]}
          onPress={() => void valider()}
          disabled={!aliment || grammes == null}>
          <Text style={styles.boutonPrimaireTexte}>Ajouter</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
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
    marginTop: 16,
    marginBottom: 10,
  },
  ligneChoix: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  choix: {
    borderWidth: 1.5,
    borderColor: '#C3CEDA',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  choixActif: {
    borderColor: '#3E7CB1',
    backgroundColor: '#E8F1F8',
  },
  choixTexte: {
    fontSize: 14,
    color: '#1F2933',
  },
  choixTexteActif: {
    color: '#2C5F8A',
    fontWeight: '700',
  },
  boutonDate: {
    borderWidth: 1.5,
    borderColor: '#C3CEDA',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  boutonDateTexte: {
    fontSize: 16,
    color: '#1F2933',
    fontVariant: ['tabular-nums'],
  },
  picker: {
    alignItems: 'center',
    marginTop: 8,
  },
  boutonOk: {
    marginTop: 4,
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#E8F1F8',
  },
  boutonOkTexte: {
    color: '#2C5F8A',
    fontWeight: '700',
    fontSize: 15,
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
  resultats: {
    borderWidth: 1,
    borderColor: '#C3CEDA',
    borderRadius: 10,
    marginTop: 6,
    overflow: 'hidden',
  },
  resultat: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#C3CEDA',
  },
  resultatNom: {
    fontSize: 15,
    color: '#1F2933',
  },
  resultatGroupe: {
    fontSize: 12,
    color: '#7B8794',
    marginTop: 1,
    textTransform: 'capitalize',
  },
  aide: {
    fontSize: 13,
    color: '#7B8794',
    marginTop: 6,
  },
  carte: {
    borderWidth: 1.5,
    borderColor: '#3E7CB1',
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
    backgroundColor: '#F5F8FA',
  },
  carteEntete: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  carteNom: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2933',
    flex: 1,
  },
  carteChanger: {
    fontSize: 14,
    color: '#3E7CB1',
    fontWeight: '600',
  },
  margeHaut: {
    marginTop: 12,
  },
  labelChamp: {
    fontSize: 15,
    color: '#1F2933',
    marginTop: 12,
    marginBottom: 4,
  },
  apercu: {
    marginTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#C3CEDA',
    paddingTop: 10,
  },
  apercuTexte: {
    fontSize: 15,
    color: '#1F2933',
    lineHeight: 22,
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
    marginTop: 24,
  },
  boutonDesactive: {
    backgroundColor: '#9FB6C9',
  },
  boutonPrimaireTexte: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
});
