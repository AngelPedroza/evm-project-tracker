import { StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

type FieldMessagesProps = {
  error?: string;
  helpText?: string;
};

/**
 * The error and the help text under a field. Forms also use it under a pair of date fields,
 * where the design shows one message for both.
 */
export function FieldMessages({ error, helpText }: FieldMessagesProps) {
  return (
    <>
      {error ? (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
      {helpText ? <Text style={styles.help}>{helpText}</Text> : null}
    </>
  );
}

const styles = StyleSheet.create({
  error: {
    ...typography.fieldError,
    color: colors.danger,
  },
  help: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
