import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { formaterDateCourte, libelleJour } from '@/logic/dates';
import { joursAvecPrises, totauxDuJour } from '@/logic/totaux';
import { useApp } from '@/store/AppContext';
import { formaterDecimal, formaterEntier } from '@/ui/format';

/** Historique : liste des jours avec au moins une saisie, du plus récent au plus ancien. */
export default function Historique() {
  const { prises } = useApp();
  const jours = joursAvecPrises(prises);

  if (jours.length === 0) {
    return (
      <View style={styles.centre}>
        <Text style={styles.vide}>
          Aucune saisie pour le moment.{'\n'}Ajoutez un aliment avec le bouton + de l&apos;écran
          principal.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.ecran}
      contentContainerStyle={styles.contenu}
      data={jours}
      keyExtractor={(cle) => cle}
      renderItem={({ item: cle }) => {
        const totaux = totauxDuJour(prises, cle);
        return (
          <Pressable
            style={styles.ligne}
            onPress={() => router.push({ pathname: '/jour/[date]', params: { date: cle } })}>
            <View style={styles.infos}>
              <Text style={styles.jour}>{libelleJour(cle)}</Text>
              <Text style={styles.date}>{formaterDateCourte(cle)}</Text>
            </View>
            <View style={styles.totaux}>
              <Text style={styles.totalTexte}>{formaterEntier(totaux.kcal)} kcal</Text>
              <Text style={styles.totalSecondaire}>
                {formaterDecimal(totaux.proteinesG)} g prot. · {formaterEntier(totaux.eauMl)} mL
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contenu: {
    padding: 16,
  },
  centre: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#FFFFFF',
  },
  vide: {
    fontSize: 16,
    color: '#52606D',
    textAlign: 'center',
    lineHeight: 24,
  },
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#C3CEDA',
  },
  infos: {
    flex: 1,
  },
  jour: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1F2933',
    textTransform: 'capitalize',
  },
  date: {
    fontSize: 13,
    color: '#7B8794',
    marginTop: 2,
  },
  totaux: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  totalTexte: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2933',
    fontVariant: ['tabular-nums'],
  },
  totalSecondaire: {
    fontSize: 12,
    color: '#52606D',
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  chevron: {
    fontSize: 22,
    color: '#9AA5B1',
  },
});
