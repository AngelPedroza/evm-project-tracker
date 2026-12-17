import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FieldMessages } from '@/shared/forms/FieldMessages';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type FieldFrameProps = {
  label: string;
  error?: string;
  helpText?: string;
  children: ReactNode;
};

/** Label on top, the field box, then its error and help text. */
export function FieldFrame({ label, error, helpText, children }: FieldFrameProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
      <FieldMessages error={error} helpText={helpText} />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.sm,
  },
  label: {
    ...typography.fieldLabel,
    color: colors.text,
  },
});
