import { StyleSheet, Text, View } from 'react-native';

import type { PercentOfBac } from '@/shared/api/types';
import { formatMoney } from '@/shared/format/formatMoney';
import { formatPercent } from '@/shared/format/formatPercent';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const PLANNED_LABEL = 'Planificado';
const COMPLETED_LABEL = 'Completado';
const SPENT_LABEL = 'Gastado';
/** A bar never draws past its track: a cost over budget shows its real percentage as text. */
const FULL_BAR_PERCENT = 100;
const EMPTY_BAR_PERCENT = 0;
const LABEL_WIDTH = 76;
const PERCENT_WIDTH = 40;
const VALUE_WIDTH = 56;
const BAR_HEIGHT = 12;
const BAR_RADIUS = 4;
const SECTION_RULE_WIDTH = 1;
const PERCENT_FONT_WEIGHT = '500';

/** How much of the track a bar fills: nothing when the API has no value, never past the end. */
function barWidthPercent(percent: number | null): number {
  return percent === null ? EMPTY_BAR_PERCENT : Math.min(percent, FULL_BAR_PERCENT);
}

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
  const rows = [
    {
      label: PLANNED_LABEL,
      percent: percentOfBac.pv,
      value: plannedValue,
      color: colors.chartPlannedValue,
    },
    {
      label: COMPLETED_LABEL,
      percent: percentOfBac.ev,
      value: earnedValue,
      color: colors.chartEarnedValue,
    },
    {
      label: SPENT_LABEL,
      percent: percentOfBac.ac,
      value: actualCost,
      color: colors.chartActualCost,
    },
  ];

  return (
    <View
      style={styles.chart}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${PLANNED_LABEL} ${formatPercent(percentOfBac.pv)}, completado ${formatPercent(percentOfBac.ev)} y gastado ${formatPercent(percentOfBac.ac)} del presupuesto de la actividad.`}
    >
      {rows.map(({ label, percent, value, color }) => (
        <View key={label} style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <View style={styles.track}>
            <View
              style={[
                styles.fill,
                { width: `${barWidthPercent(percent)}%` as const, backgroundColor: color },
              ]}
            />
          </View>
          <Text style={styles.percent}>{formatPercent(percent)}</Text>
          <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
            {formatMoney(value)}
          </Text>
        </View>
      ))}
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  label: {
    width: LABEL_WIDTH,
    fontSize: typography.status.fontSize,
    lineHeight: typography.status.lineHeight,
    color: colors.text,
  },
  track: {
    flex: 1,
    height: BAR_HEIGHT,
    borderRadius: BAR_RADIUS,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
  },
  fill: {
    height: BAR_HEIGHT,
    borderRadius: BAR_RADIUS,
  },
  percent: {
    width: PERCENT_WIDTH,
    fontSize: typography.status.fontSize,
    lineHeight: typography.status.lineHeight,
    fontWeight: PERCENT_FONT_WEIGHT,
    fontVariant: ['tabular-nums'],
    textAlign: 'right',
    color: colors.text,
  },
  value: {
    width: VALUE_WIDTH,
    fontSize: typography.status.fontSize,
    lineHeight: typography.status.lineHeight,
    fontVariant: ['tabular-nums'],
    textAlign: 'right',
    color: colors.textSecondary,
  },
});
