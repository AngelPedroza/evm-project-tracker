import { StyleSheet, Text, View } from 'react-native';

import { formatMoney } from '@/shared/format/formatMoney';
import { formatPercent } from '@/shared/format/formatPercent';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

/** A bar never draws past its track: a cost over budget shows its real percentage as text. */
const FULL_BAR_PERCENT = 100;
const EMPTY_BAR_PERCENT = 0;
const LABEL_WIDTH = 76;
const PERCENT_WIDTH = 40;
const VALUE_WIDTH = 56;
const BAR_HEIGHT = 12;
const BAR_RADIUS = 4;
const PERCENT_FONT_WEIGHT = '500';

/** How much of the track a bar fills: nothing when the API has no value, never past the end. */
function barWidthPercent(percent: number | null): number {
  return percent === null ? EMPTY_BAR_PERCENT : Math.min(percent, FULL_BAR_PERCENT);
}

type ProgressBarRowProps = {
  label: string;
  /** The share of the activity budget, as the API returns it. */
  percent: number | null;
  value: number;
  color: string;
};

/** One bar of the activity: its label, the bar over the budget, the percentage and the amount. */
export function ProgressBarRow({ label, percent, value, color }: ProgressBarRowProps) {
  return (
    <View style={styles.row}>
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
  );
}

const styles = StyleSheet.create({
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
