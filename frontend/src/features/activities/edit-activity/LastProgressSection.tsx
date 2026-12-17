import { StyleSheet, Text, View } from 'react-native';

import type { DateTime } from '@/shared/api/types';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { ProgressFields } from '../components/ProgressFields';
import type { ProgressValues } from '../components/readProgressInput';

import { formatUtcDay } from './formatUtcDay';

const LAST_PROGRESS_TITLE = 'Último avance registrado';

type LastProgressSectionProps = {
  progressUpdatedAt: DateTime;
  values: ProgressValues;
  onChange: (change: Partial<ProgressValues>) => void;
  errors: FieldErrorMessages;
};

/** The last progress update, to fix a typo in it. Correcting it keeps its date. */
export function LastProgressSection({
  progressUpdatedAt,
  values,
  onChange,
  errors,
}: LastProgressSectionProps) {
  return (
    <View style={styles.lastProgress}>
      <View style={styles.lastProgressHeading}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          {LAST_PROGRESS_TITLE}
        </Text>
        <Text style={styles.sectionNote}>
          {`Del ${formatUtcDay(progressUpdatedAt)}. Corregirlo no cambia esa fecha.`}
        </Text>
      </View>
      <ProgressFields
        values={{ percentComplete: values.percentComplete, actualCost: values.actualCost }}
        onChange={onChange}
        errors={errors}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  lastProgress: {
    gap: spacing.lg,
  },
  lastProgressHeading: {
    gap: spacing.xxs,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.text,
  },
  sectionNote: {
    ...typography.secondary,
    color: colors.textSecondary,
  },
});
