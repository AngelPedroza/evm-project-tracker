import { StyleSheet, View } from 'react-native';

import type { PercentOfBac } from '@/shared/api/types';
import { formatPercent } from '@/shared/format/formatPercent';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';

import { ProgressBarRow } from './ProgressBarRow';

const PLANNED_LABEL = 'Planificado';
const COMPLETED_LABEL = 'Completado';
const SPENT_LABEL = 'Gastado';
const SECTION_RULE_WIDTH = 1;

type ActivityProgressBarsProps = {
  /** PV, EV and AC as a percentage of the activity budget, as the API returns them. */
  percentOfBac: PercentOfBac;
  plannedValue: number;
  earnedValue: number;
  actualCost: number;
};

/**
 * Planned, completed and spent, each as a bar over the activity budget. The percentages
 * come from the API; the bar only draws them, up to a full track.
 */
export function ActivityProgressBars({
  percentOfBac,
  plannedValue,
  earnedValue,
  actualCost,
}: ActivityProgressBarsProps) {
  return (
    <View
      style={styles.chart}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${PLANNED_LABEL} ${formatPercent(percentOfBac.pv)}, completado ${formatPercent(percentOfBac.ev)} y gastado ${formatPercent(percentOfBac.ac)} del presupuesto de la actividad.`}
    >
      <ProgressBarRow
        label={PLANNED_LABEL}
        percent={percentOfBac.pv}
        value={plannedValue}
        color={colors.chartPlannedValue}
      />
      <ProgressBarRow
        label={COMPLETED_LABEL}
        percent={percentOfBac.ev}
        value={earnedValue}
        color={colors.chartEarnedValue}
      />
      <ProgressBarRow
        label={SPENT_LABEL}
        percent={percentOfBac.ac}
        value={actualCost}
        color={colors.chartActualCost}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  chart: {
    gap: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: SECTION_RULE_WIDTH,
    borderTopColor: colors.border,
  },
});
