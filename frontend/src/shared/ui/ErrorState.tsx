import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type ErrorStateProps = {
  title: string;
  message: string;
  retryLabel: string;
  onRetry: () => void;
};

export function ErrorState({ title, message, retryLabel, onRetry }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
      <Pressable style={styles.retry} accessibilityRole="button" onPress={onRetry}>
        <Text style={styles.retryLabel}>{retryLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.giant,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.stateTitle,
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
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xxxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radius.pill,
  },
  retryLabel: {
    ...typography.button,
    color: colors.text,
  },
});
