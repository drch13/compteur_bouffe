import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Jauge } from '@/components/Jauge';
import { LignePrise } from '@/components/LignePrise';
import { libelleJour } from '@/logic/dates';
import { additionner, parTypeRepas, prisesDuJour } from '@/logic/totaux';
import { TYPES_REPAS } from '@/logic/types';
import { useApp } from '@/store/AppContext';
import { formaterDecimal } from '@/ui/format';

/** Détail d'une journée : jauges du jour et repas saisis, avec suppression. */
export default function JourDetail() {
  const { date } = useLocalSearchParams<{ date: string }>();
  const { besoins, prises, supprimerPrise } = useApp();

  const cle = typeof date === 'string' ? date : '';
  const prisesJour = prisesDuJour(prises, cle);
  const totaux = additionner(prisesJour);
  const groupes = parTypeRepas(prisesJour);

  const confirmerSuppression = (id: string, nom: string) => {
    Alert.alert('Supprimer cette prise ?', nom, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => void supprimerPrise(id) },
    ]);
  };

  return (
    <ScrollView style={styles.ecran} contentContainerStyle={styles.contenu}>
      <Stack.Screen options={{ title: libelleJour(cle) }} />

      {besoins && (
        <View style={styles.jauges}>
          <Jauge
            label="Protéines"
            valeur={totaux.proteinesG}
            objectif={besoins.proteinesG}
            unite="g"
            formater={formaterDecimal}
          />
          <Jauge label="Calories" valeur={totaux.kcal} objectif={besoins.caloriesKcal} unite="kcal" />
          <Jauge label="Eau" valeur={totaux.eauMl} objectif={besoins.eauMl} unite="mL" />
          <Jauge label="Calcium" valeur={totaux.calciumMg} objectif={besoins.calciumMg} unite="mg" />
        </View>
      )}

      {groupes.length === 0 ? (
        <Text style={styles.vide}>Aucune saisie ce jour-là.</Text>
      ) : (
        groupes.map((groupe) => (
          <View key={groupe.type} style={styles.groupe}>
            <Text style={styles.titreGroupe}>
              {TYPES_REPAS.find((t) => t.cle === groupe.type)?.libelle ?? groupe.type}
            </Text>
            {groupe.prises.map((prise) => (
              <LignePrise
                key={prise.id}
                prise={prise}
                onSupprimer={() => confirmerSuppression(prise.id, prise.alimentNom)}
              />
            ))}
          </View>
        ))
      )}
    </ScrollView>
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
  jauges: {
    marginBottom: 8,
  },
  groupe: {
    marginBottom: 14,
  },
  titreGroupe: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3E7CB1',
    marginTop: 8,
  },
  vide: {
    fontSize: 15,
    color: '#7B8794',
    fontStyle: 'italic',
    marginTop: 16,
  },
});
