import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconeHistorique } from '@/components/IconeHistorique';
import { Jauge } from '@/components/Jauge';
import { LignePrise } from '@/components/LignePrise';
import { cleDate, formaterDateLongue } from '@/logic/dates';
import { additionner, parTypeRepas, prisesDuJour } from '@/logic/totaux';
import { TYPES_REPAS } from '@/logic/types';
import { useApp } from '@/store/AppContext';
import { formaterDecimal } from '@/ui/format';

/** Vue principale : les 4 jauges du jour, les repas saisis et les 2 boutons du bas. */
export default function AujourdHui() {
  const { pret, profil, besoins, prises, supprimerPrise } = useApp();
  const [repasOuvert, setRepasOuvert] = useState(false);
  const insets = useSafeAreaInsets();

  if (!pret) {
    return (
      <View style={[styles.centre, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color="#3E7CB1" />
      </View>
    );
  }

  if (!profil || !besoins) {
    return (
      <View style={[styles.centre, { paddingTop: insets.top, paddingHorizontal: 32 }]}>
        <Text style={styles.titre}>Bienvenue</Text>
        <Text style={styles.texteCentre}>
          Pour calculer vos besoins quotidiens (calories, protéines, eau, calcium),
          commencez par renseigner votre profil.
        </Text>
        <Pressable style={styles.boutonPrimaire} onPress={() => router.push('/parametres')}>
          <Text style={styles.boutonPrimaireTexte}>Renseigner mon profil</Text>
        </Pressable>
      </View>
    );
  }

  const cleJour = cleDate(new Date());
  const prisesJour = prisesDuJour(prises, cleJour);
  const totaux = additionner(prisesJour);
  const groupes = parTypeRepas(prisesJour);

  const confirmerSuppression = (id: string, nom: string) => {
    Alert.alert('Supprimer cette prise ?', nom, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => void supprimerPrise(id) },
    ]);
  };

  return (
    <View style={[styles.ecran, { paddingTop: insets.top }]}>
      <View style={styles.entete}>
        <View>
          <Text style={styles.titre}>Aujourd&apos;hui</Text>
          <Text style={styles.date}>{formaterDateLongue(cleJour)}</Text>
        </View>
        <Pressable
          style={styles.boutonParam}
          onPress={() => router.push('/parametres')}
          accessibilityLabel="Ouvrir les paramètres">
          <Text style={styles.boutonParamTexte}>Param</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.contenu} contentContainerStyle={styles.contenuInner}>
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

        <Pressable
          style={styles.enteteRepas}
          onPress={() => setRepasOuvert((ouvert) => !ouvert)}
          accessibilityLabel="Afficher les repas du jour">
          <Text style={styles.texteRepas}>Repas</Text>
          <Text style={styles.chevron}>{repasOuvert ? '▴' : '▾'}</Text>
        </Pressable>

        {repasOuvert &&
          (groupes.length === 0 ? (
            <Text style={styles.vide}>Aucun aliment saisi aujourd&apos;hui.</Text>
          ) : (
            groupes.map((groupe) => (
              <View key={groupe.type} style={styles.groupeRepas}>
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
          ))}
      </ScrollView>

      <View style={[styles.barreBas, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <Pressable
          style={styles.boutonHistorique}
          onPress={() => router.push('/historique')}
          accessibilityLabel="Ouvrir l'historique">
          <IconeHistorique />
          <Text style={styles.boutonHistoriqueTexte}>Historique</Text>
        </Pressable>
        <Pressable
          style={styles.boutonPlus}
          onPress={() => router.push('/saisie')}
          accessibilityLabel="Ajouter un aliment">
          <Text style={styles.plus}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centre: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  texteCentre: {
    fontSize: 16,
    color: '#52606D',
    textAlign: 'center',
    marginVertical: 16,
    lineHeight: 24,
  },
  entete: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  titre: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2933',
  },
  date: {
    fontSize: 14,
    color: '#52606D',
    marginTop: 2,
    textTransform: 'capitalize',
  },
  boutonParam: {
    borderWidth: 1.5,
    borderColor: '#1F2933',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  boutonParamTexte: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2933',
  },
  contenu: {
    flex: 1,
  },
  contenuInner: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
  },
  enteteRepas: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#C3CEDA',
  },
  texteRepas: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2933',
  },
  chevron: {
    fontSize: 16,
    color: '#52606D',
  },
  vide: {
    fontSize: 14,
    color: '#7B8794',
    fontStyle: 'italic',
    paddingVertical: 8,
  },
  groupeRepas: {
    marginBottom: 10,
  },
  titreGroupe: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3E7CB1',
    marginTop: 6,
  },
  barreBas: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1F2933',
    backgroundColor: '#FFFFFF',
  },
  boutonHistorique: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 8,
  },
  boutonHistoriqueTexte: {
    fontSize: 16,
    color: '#1F2933',
  },
  boutonPlus: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3E7CB1',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  plus: {
    fontSize: 34,
    lineHeight: 38,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  boutonPrimaire: {
    backgroundColor: '#3E7CB1',
    borderRadius: 10,
    paddingHorizontal: 22,
    paddingVertical: 12,
    marginTop: 8,
  },
  boutonPrimaireTexte: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
