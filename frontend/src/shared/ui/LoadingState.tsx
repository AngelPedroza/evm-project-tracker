import { StyleSheet, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';

const SKELETON_BLOCKS = [
  { id: 'selector', width: '100%', height: 36 },
  { id: 'caption', width: '55%', height: 16 },
  { id: 'heading', width: '100%', height: 44 },
  { id: 'line', width: '70%', height: 16 },
  { id: 'figures', width: '100%', height: 64 },
  { id: 'chart', width: '100%', height: 96 },
  { id: 'actions', width: '100%', height: 44 },
] as const;

type LoadingStateProps = {
  /** Read by screen readers, for example "Cargando proyectos". */
  label: string;
};

export function LoadingState({ label }: LoadingStateProps) {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
    >
      {SKELETON_BLOCKS.map(({ id, width, height }) => (
        <View key={id} style={[styles.block, { width, height }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xxl,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  block: {
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
  },
});
