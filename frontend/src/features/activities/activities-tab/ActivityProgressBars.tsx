import { StyleSheet, Text, View } from 'react-native';

import { formatMoney } from '@/shared/format/formatMoney';
import { formatPercent } from '@/shared/format/formatPercent';
import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const PLANNED_LABEL = 'Planificado';
const COMPLETED_LABEL = 'Completado';
const LABEL_WIDTH = 76;
const PERCENT_WIDTH = 40;
const VALUE_WIDTH = 56;
const BAR_HEIGHT = 12;
const BAR_RADIUS = 4;
const SECTION_RULE_WIDTH = 1;
const PERCENT_FONT_WEIGHT = '500';

type ActivityProgressBarsProps = {
  /** % planned at the cutoff date, as the API returns it (0 to 100). */
  plannedPercent: number;
  /** Current % complete, as the API returns it (0 to 100). */
  percentComplete: number;
  plannedValue: number;
  earnedValue: number;
};

/**
 * Planned and completed, each as a bar over the activity budget. Both percentages
 * come from the API; the bar only draws them.
 */
export function ActivityProgressBars({
  plannedPercent,
  percentComplete,
  plannedValue,
  earnedValue,
}: ActivityProgressBarsProps) {
  const rows = [
    {
      label: PLANNED_LABEL,
      percent: plannedPercent,
      value: plannedValue,
      color: colors.chartPlannedValue,
    },
    {
      label: COMPLETED_LABEL,
      percent: percentComplete,
      value: earnedValue,
      color: colors.chartEarnedValue,
    },
  ];

  return (
    <View
      style={styles.chart}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${PLANNED_LABEL} ${formatPercent(plannedPercent)} y completado ${formatPercent(percentComplete)} del presupuesto de la actividad.`}
    >
      {rows.map(({ label, percent, value, color }) => (
        <View key={label} style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${percent}%` as const, backgroundColor: color }]} />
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
