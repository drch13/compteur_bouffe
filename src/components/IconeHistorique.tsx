import { StyleSheet, View } from 'react-native';

/** Icône « historique » : trois bâtonnets de hauteur croissante. */
export function IconeHistorique({ couleur = '#1F2933' }: { couleur?: string }) {
  return (
    <View style={styles.conteneur}>
      {[9, 15, 21].map((hauteur) => (
        <View
          key={hauteur}
          style={[styles.barre, { height: hauteur, backgroundColor: couleur }]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  conteneur: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    height: 24,
  },
  barre: {
    width: 5,
    borderRadius: 2,
  },
});
