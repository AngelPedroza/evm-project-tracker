import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { PillButton, type PillButtonVariant } from '@/shared/ui/PillButton';

type StateMessageAction = {
  label: string;
  onPress: () => void;
  variant: PillButtonVariant;
};

type StateMessageProps = {
  title: string;
  message: string;
  /** The button under the message, when the state offers a way out. */
  action?: StateMessageAction;
};

/**
 * A centered title, a message and an optional button, in place of content that is not there.
 * `EmptyState`, `ErrorState` and the project list's "no results" are built on it.
 */
export function StateMessage({ title, message, action }: StateMessageProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
      {action ? <PillButton {...action} style={styles.action} /> : null}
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
    marginTop: spacing.lg,
  },
});
