import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CalendarArrow } from '@/shared/forms/CalendarArrow';
import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const PREVIOUS_ARROW = '‹';
const NEXT_ARROW = '›';
const DIVIDER_WIDTH = 1;

type CalendarNavigationProps = {
  /** "diciembre de 2026 ▾" over the days, "2027" over the months. */
  label: string;
  /** When given, the label is a button. */
  onPressLabel?: () => void;
  previousLabel: string;
  nextLabel: string;
  canGoPrevious: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

/** The line with the month or the year on the left and the arrows on the right. */
export function CalendarNavigation({
  label,
  onPressLabel,
  previousLabel,
  nextLabel,
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
}: CalendarNavigationProps) {
  return (
    <View style={styles.row}>
      {onPressLabel ? (
        <Pressable style={styles.labelBox} onPress={onPressLabel} accessibilityRole="button">
          <Text style={styles.label}>{label}</Text>
        </Pressable>
      ) : (
        <View style={styles.labelBox}>
          <Text style={styles.label}>{label}</Text>
        </View>
      )}
      <View style={styles.arrows}>
        <CalendarArrow
          symbol={PREVIOUS_ARROW}
          label={previousLabel}
          isEnabled={canGoPrevious}
          onPress={onPrevious}
        />
        <CalendarArrow
          symbol={NEXT_ARROW}
          label={nextLabel}
          isEnabled={canGoNext}
          onPress={onNext}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    borderTopWidth: DIVIDER_WIDTH,
    borderTopColor: colors.border,
  },
  labelBox: {
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
    paddingLeft: spacing.xs,
  },
  label: {
    ...typography.button,
    color: colors.text,
  },
  arrows: {
    flexDirection: 'row',
  },
});
