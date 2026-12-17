import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const ACTION_BORDER_WIDTH = 1;

type NoResultsStateProps = {
  title: string;
  message: string;
  actionLabel: string;
  onAction: () => void;
};

/** Says that a filter left the list empty and offers the way out with an outline button. */
export function NoResultsState({ title, message, actionLabel, onAction }: NoResultsStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
      <Pressable style={styles.action} accessibilityRole="button" onPress={onAction}>
        <Text style={styles.actionLabel}>{actionLabel}</Text>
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
  action: {
    minHeight: MIN_TOUCH_TARGET,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xxxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: ACTION_BORDER_WIDTH,
    borderColor: colors.borderStrong,
    borderRadius: radius.pill,
  },
  actionLabel: {
    ...typography.button,
    color: colors.text,
  },
});
