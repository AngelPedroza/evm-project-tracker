import { StyleSheet, Text, View } from 'react-native';

import type { DateOnly } from '@/shared/api/types';
import { formatDateOnly } from '@/shared/format/formatDateOnly';
import { formatMoney } from '@/shared/format/formatMoney';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { ReadOnlyRow } from './ReadOnlyRow';

const BUDGET_LABEL = 'Presupuesto';
const DATES_LABEL = 'Fechas';
const BASELINE_NOTE =
  'El presupuesto y las fechas definen la actividad y no se pueden cambiar. Si están mal, elimina la actividad y créala de nuevo.';

type ActivityBaselineProps = {
  bac: number;
  startDate: DateOnly;
  endDate: DateOnly;
};

/** The budget and the dates, read only: they are the activity's baseline. */
export function ActivityBaseline({ bac, startDate, endDate }: ActivityBaselineProps) {
  return (
    <View style={styles.baseline}>
      <ReadOnlyRow label={BUDGET_LABEL} value={formatMoney(bac)} />
      <ReadOnlyRow
        label={DATES_LABEL}
        value={`${formatDateOnly(startDate)} a ${formatDateOnly(endDate)}`}
      />
      <Text style={styles.note}>{BASELINE_NOTE}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  baseline: {
    gap: spacing.md,
  },
  note: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
