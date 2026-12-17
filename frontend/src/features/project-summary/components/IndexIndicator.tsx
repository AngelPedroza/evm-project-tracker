import { StyleSheet, Text, View } from 'react-native';

import type { CostStatus, ScheduleStatus } from '@/shared/api/types';
import { formatIndex } from '@/shared/format/formatIndex';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { StatusBadge } from '@/shared/ui/StatusBadge';
import { indicatorTone, TONE_STYLES } from '@/shared/ui/statusTone';

import { INDEX_THRESHOLD, indexMeterPercent, THRESHOLD_PERCENT } from './indexMeterScale';

const THRESHOLD_TEXT = String(INDEX_THRESHOLD);
const THRESHOLD_DESCRIPTION = `El umbral es ${THRESHOLD_TEXT}.`;

const METER_HEIGHT = 6;
const METER_MARGIN_TOP = 6;
const METER_MARGIN_BOTTOM = 18;
const THRESHOLD_MARK_WIDTH = 2;
const THRESHOLD_MARK_HEIGHT = 14;
const THRESHOLD_MARK_TOP = -4;
const THRESHOLD_LABEL_TOP = 12;
const THRESHOLD_LABEL_WIDTH = 16;

type IndexIndicatorProps = {
  /** "Costo" or "Cronograma". */
  name: string;
  /** "CPI" or "SPI". */
  code: string;
  value: number | null;
  /** The API's interpretation of this index. */
  status: CostStatus | ScheduleStatus;
};

export function IndexIndicator({ name, code, value, status }: IndexIndicatorProps) {
  const formattedValue = formatIndex(value);
  const fillColor = TONE_STYLES[indicatorTone(status)].markColor;

  return (
    <View style={styles.indicator}>
      <Text style={styles.name}>
        {name} <Text style={styles.code}>{code}</Text>
      </Text>
      <Text style={styles.value}>{formattedValue}</Text>
      <View
        style={styles.meter}
        accessible
        accessibilityRole="image"
        accessibilityLabel={`${code} ${formattedValue}. ${THRESHOLD_DESCRIPTION}`}
      >
        {value === null ? null : (
          <View
            style={[
              styles.fill,
              { width: `${indexMeterPercent(value)}%`, backgroundColor: fillColor },
            ]}
          />
        )}
        <View style={styles.thresholdMark} />
        <Text style={styles.thresholdLabel}>{THRESHOLD_TEXT}</Text>
      </View>
      <StatusBadge status={status} />
    </View>
  );
}

const styles = StyleSheet.create({
  indicator: {
    flex: 1,
    gap: spacing.sm,
  },
  name: {
    ...typography.secondary,
    color: colors.textSecondary,
  },
  code: {
    ...typography.caption,
  },
  value: {
    ...typography.number,
    color: colors.text,
  },
  meter: {
    height: METER_HEIGHT,
    marginTop: METER_MARGIN_TOP,
    marginBottom: METER_MARGIN_BOTTOM,
    borderRadius: METER_HEIGHT / 2,
    backgroundColor: colors.border,
  },
  fill: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: METER_HEIGHT,
    borderRadius: METER_HEIGHT / 2,
  },
  thresholdMark: {
    position: 'absolute',
    top: THRESHOLD_MARK_TOP,
    left: `${THRESHOLD_PERCENT}%`,
    marginLeft: -THRESHOLD_MARK_WIDTH / 2,
    width: THRESHOLD_MARK_WIDTH,
    height: THRESHOLD_MARK_HEIGHT,
    backgroundColor: colors.text,
  },
  thresholdLabel: {
    ...typography.caption,
    position: 'absolute',
    top: THRESHOLD_LABEL_TOP,
    left: `${THRESHOLD_PERCENT}%`,
    marginLeft: -THRESHOLD_LABEL_WIDTH / 2,
    width: THRESHOLD_LABEL_WIDTH,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});
