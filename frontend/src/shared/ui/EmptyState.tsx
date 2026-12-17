import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type EmptyStateAction = {
  label: string;
  onPress: () => void;
};

type EmptyStateProps = {
  title: string;
  message: string;
  action?: EmptyStateAction;
};

export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
      {action ? (
        <Pressable style={styles.action} accessibilityRole="button" onPress={action.onPress}>
          <Text style={styles.actionLabel}>{action.label}</Text>
        </Pressable>
      ) : null}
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
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceInverse,
  },
  actionLabel: {
    ...typography.button,
    color: colors.textOnInverse,
  },
});
