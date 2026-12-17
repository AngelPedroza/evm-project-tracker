import { StyleSheet, Text, View } from 'react-native';

import type { CostStatus, ScheduleStatus } from '@/shared/api/types';
import { formatIndex } from '@/shared/format/formatIndex';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { StatusBadge } from '@/shared/ui/StatusBadge';
import { indicatorTone, TONE_STYLES } from '@/shared/ui/statusTone';

/** The gauge goes from 0 to 2, so the threshold 1 sits in the middle. */
const GAUGE_MAX_INDEX = 2;
const FULL_PERCENT = 100;
const THRESHOLD_POSITION = '50%';
const THRESHOLD_LABEL = '1';
const TRACK_HEIGHT = 6;
const TRACK_TOP = 6;
const GAUGE_HEIGHT = 30;
const MARK_WIDTH = 2;
const MARK_HEIGHT = 14;
const MARK_OVERHANG = (MARK_HEIGHT - TRACK_HEIGHT) / 2;
const THRESHOLD_LABEL_TOP = 18;
const THRESHOLD_LABEL_WIDTH = 16;

type IndexGaugeProps = {
  title: string;
  code: string;
  value: number | null;
  status: CostStatus | ScheduleStatus;
};

function fillPercent(value: number): number {
  return Math.min(FULL_PERCENT, (value / GAUGE_MAX_INDEX) * FULL_PERCENT);
}

/** A CPI or SPI value with its gauge and its status. A `null` value draws no fill. */
export function IndexGauge({ title, code, value, status }: IndexGaugeProps) {
  const formattedValue = formatIndex(value);
  const fillColor = TONE_STYLES[indicatorTone(status)].markColor;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {`${title} `}
        <Text style={styles.code}>{code}</Text>
      </Text>
      <Text style={styles.value}>{formattedValue}</Text>
      <View
        style={styles.gauge}
        accessible
        accessibilityRole="image"
        accessibilityLabel={`${code} ${formattedValue}. El umbral es ${THRESHOLD_LABEL}.`}
      >
        <View style={styles.track}>
          {value === null ? null : (
            <View
              style={[
                styles.fill,
                { width: `${fillPercent(value)}%` as const, backgroundColor: fillColor },
              ]}
            />
          )}
        </View>
        <View style={styles.thresholdMark} />
        <Text style={styles.thresholdLabel}>{THRESHOLD_LABEL}</Text>
      </View>
      <StatusBadge status={status} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 0,
    gap: spacing.sm,
  },
  title: {
    ...typography.secondary,
    color: colors.textSecondary,
  },
  code: {
    ...typography.caption,
  },
  value: {
    ...typography.number,
    fontVariant: ['tabular-nums'],
    color: colors.text,
  },
  gauge: {
    height: GAUGE_HEIGHT,
    paddingTop: TRACK_TOP,
  },
  track: {
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  fill: {
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
  },
  thresholdMark: {
    position: 'absolute',
    left: THRESHOLD_POSITION,
    top: TRACK_TOP - MARK_OVERHANG,
    width: MARK_WIDTH,
    height: MARK_HEIGHT,
    marginLeft: -MARK_WIDTH / 2,
    backgroundColor: colors.text,
  },
  thresholdLabel: {
    ...typography.caption,
    position: 'absolute',
    left: THRESHOLD_POSITION,
    top: THRESHOLD_LABEL_TOP,
    width: THRESHOLD_LABEL_WIDTH,
    marginLeft: -THRESHOLD_LABEL_WIDTH / 2,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});
