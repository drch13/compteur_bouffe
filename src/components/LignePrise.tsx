import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formaterHeure } from '@/logic/dates';
import type { PriseAlimentaire } from '@/logic/types';
import { formaterDecimal, formaterEntier } from '@/ui/format';

interface LignePriseProps {
  prise: PriseAlimentaire;
  /** Si fourni, affiche un bouton de suppression. */
  onSupprimer?: () => void;
}

/** Une prise alimentaire : aliment, quantité, heure et apports estimés. */
export function LignePrise({ prise, onSupprimer }: LignePriseProps) {
  return (
    <View style={styles.ligne}>
      <View style={styles.infos}>
        <Text style={styles.nom} numberOfLines={2}>
          {prise.alimentNom}
        </Text>
        <Text style={styles.detail}>
          {formaterEntier(prise.grammes)} g · {formaterHeure(prise.dateHeure)} ·{' '}
          {formaterEntier(prise.kcal)} kcal · {formaterDecimal(prise.proteinesG)} g prot.
        </Text>
      </View>
      {onSupprimer && (
        <Pressable
          onPress={onSupprimer}
          style={styles.boutonSupprimer}
          accessibilityLabel={`Supprimer ${prise.alimentNom}`}
          hitSlop={8}>
          <Text style={styles.croix}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#C3CEDA',
  },
  infos: {
    flex: 1,
    paddingRight: 8,
  },
  nom: {
    fontSize: 15,
    color: '#1F2933',
  },
  detail: {
    fontSize: 13,
    color: '#52606D',
    marginTop: 2,
  },
  boutonSupprimer: {
    padding: 6,
  },
  croix: {
    fontSize: 16,
    color: '#B3261E',
  },
});
