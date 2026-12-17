import { StyleSheet, Text, View } from 'react-native';

import { TODAY_LABEL } from '@/shared/format/spanishDateNames';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const KEY_MARK_SIZE = 14;
const TODAY_RING_WIDTH = 1;

type CalendarLegendProps = {
  /** True when today's ring is in the month on screen. */
  showToday: boolean;
  /** The reference day's label, when its grey circle is in the month on screen. */
  referenceLabel: string | null;
};

/** Says what the ring and the grey circle mean. Only for the marks the month on screen shows. */
export function CalendarLegend({ showToday, referenceLabel }: CalendarLegendProps) {
  if (!showToday && referenceLabel === null) {
    return null;
  }

  return (
    <View style={styles.legend}>
      {showToday ? (
        <View style={styles.key}>
          <View style={[styles.keyMark, styles.todayMark]} />
          <Text style={styles.keyLabel}>{TODAY_LABEL}</Text>
        </View>
      ) : null}
      {referenceLabel !== null ? (
        <View style={styles.key}>
          <View style={[styles.keyMark, styles.referenceMark]} />
          <Text style={styles.keyLabel}>{referenceLabel}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  legend: {
    flexDirection: 'row',
    gap: spacing.xl,
    paddingTop: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  key: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  keyMark: {
    width: KEY_MARK_SIZE,
    height: KEY_MARK_SIZE,
    borderRadius: KEY_MARK_SIZE / 2,
  },
  todayMark: {
    borderWidth: TODAY_RING_WIDTH,
    borderColor: colors.text,
  },
  referenceMark: {
    backgroundColor: colors.border,
  },
  keyLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
