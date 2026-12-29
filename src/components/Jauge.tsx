import { StyleSheet, Text, View, type DimensionValue } from 'react-native';
import { formaterEntier } from '@/ui/format';

interface JaugeProps {
  label: string;
  /** Cumul de la journée. */
  valeur: number;
  /** Objectif quotidien. */
  objectif: number;
  unite: string;
  /** Formate une valeur pour l'affichage (défaut : arrondi à l'entier). */
  formater?: (v: number) => string;
}

/**
 * Une ligne « Label  x / y unité » avec, en dessous, une jauge horizontale
 * qui se remplit en fonction de x/y (bleu en cours, vert une fois l'objectif
 * atteint).
 */
export function Jauge({ label, valeur, objectif, unite, formater }: JaugeProps) {
  const f = formater ?? formaterEntier;
  const ratio = objectif > 0 ? valeur / objectif : 0;
  const pourcentage = Math.min(100, Math.max(0, ratio * 100));
  const atteint = ratio >= 1 && objectif > 0;
  const largeur = `${pourcentage}%` as DimensionValue;

  return (
    <View style={styles.bloc}>
      <View style={styles.ligne}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.valeurs}>
          {f(valeur)} {unite} / {f(objectif)} {unite}
        </Text>
      </View>
      <View style={styles.piste}>
        <View
          style={[styles.remplissage, { width: largeur }, atteint && styles.remplissageAtteint]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bloc: {
    marginBottom: 22,
  },
  ligne: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 6,
  },
  label: {
    fontSize: 19,
    fontWeight: '600',
    color: '#1F2933',
  },
  valeurs: {
    fontSize: 16,
    color: '#52606D',
    fontVariant: ['tabular-nums'],
  },
  piste: {
    height: 16,
    borderRadius: 8,
    backgroundColor: '#E4E9EF',
    borderWidth: 1,
    borderColor: '#C3CEDA',
    overflow: 'hidden',
  },
  remplissage: {
    height: '100%',
    backgroundColor: '#3E7CB1',
  },
  remplissageAtteint: {
    backgroundColor: '#2E7D32',
  },
});
