import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type ReadOnlyRowProps = {
  label: string;
  value: string;
};

/** A value the form shows but does not let change, for example the budget. */
export function ReadOnlyRow({ label, value }: ReadOnlyRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  label: {
    ...typography.secondary,
    color: colors.textSecondary,
  },
  value: {
    ...typography.fieldLabel,
    color: colors.text,
  },
});
