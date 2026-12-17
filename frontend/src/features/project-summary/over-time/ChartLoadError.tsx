import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { OVER_TIME_VIEW_HEIGHT } from './overTimeLayout';

const TITLE = 'No se pudo cargar la gráfica';
const MESSAGE = 'Revisa tu conexión a internet e inténtalo de nuevo.';
const RETRY_LABEL = 'Reintentar';
const BUTTON_BORDER_WIDTH = 1;

type ChartLoadErrorProps = {
  onRetry: () => void;
};

/** Takes the place of the chart, so the rest of the summary stays on screen. */
export function ChartLoadError({ onRetry }: ChartLoadErrorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {TITLE}
      </Text>
      <Text style={styles.message}>{MESSAGE}</Text>
      <Pressable style={styles.retry} accessibilityRole="button" onPress={onRetry}>
        <Text style={styles.retryLabel}>{RETRY_LABEL}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: OVER_TIME_VIEW_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceSubtle,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.text,
    textAlign: 'center',
  },
  message: {
    ...typography.secondary,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  retry: {
    minHeight: MIN_TOUCH_TARGET,
    marginTop: spacing.xs,
    paddingHorizontal: spacing.xxxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: BUTTON_BORDER_WIDTH,
    borderColor: colors.borderStrong,
    borderRadius: radius.pill,
  },
  retryLabel: {
    ...typography.button,
    color: colors.text,
  },
});
