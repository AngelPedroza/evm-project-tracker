import { StyleSheet, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';

const LOADING_LABEL = 'Cargando proyectos';
const SKELETON_CARD_KEYS = ['first', 'second', 'third'] as const;
const SKELETON_FIGURE_KEYS = ['cpi', 'spi', 'eac'] as const;

const FILTERS_HEIGHT = 32;
const FILTERS_WIDTH = '70%';
const NAME_HEIGHT = 20;
const NAME_WIDTH = '60%';
const STATUS_HEIGHT = 14;
const STATUS_WIDTH = '45%';
const FIGURE_HEIGHT = 28;
const CARD_GAP = 14;
const CARD_BORDER_WIDTH = 1;

/** The shape of the list in grey, without buttons, while the projects arrive. */
export function ProjectListLoading() {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={LOADING_LABEL}
    >
      <View style={styles.filters} />
      {SKELETON_CARD_KEYS.map((cardKey) => (
        <View key={cardKey} style={styles.card}>
          <View style={styles.name} />
          <View style={styles.status} />
          <View style={styles.figures}>
            {SKELETON_FIGURE_KEYS.map((figureKey) => (
              <View key={figureKey} style={styles.figure} />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xl,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  filters: {
    height: FILTERS_HEIGHT,
    width: FILTERS_WIDTH,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  card: {
    gap: CARD_GAP,
    padding: spacing.xl,
    borderWidth: CARD_BORDER_WIDTH,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  name: {
    height: NAME_HEIGHT,
    width: NAME_WIDTH,
    borderRadius: radius.sm,
    backgroundColor: colors.skeleton,
  },
  status: {
    height: STATUS_HEIGHT,
    width: STATUS_WIDTH,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
  },
  figures: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  figure: {
    flex: 1,
    height: FIGURE_HEIGHT,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
  },
});
