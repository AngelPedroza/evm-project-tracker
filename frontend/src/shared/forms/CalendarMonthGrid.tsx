import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  addMonths,
  type DateRange,
  firstMonthOfYear,
  hasSelectableDay,
  isSameMonth,
} from '@/shared/forms/calendarDates';
import { formatMonthAndYear } from '@/shared/format/formatDateOnly';
import { MONTH_ABBREVIATIONS } from '@/shared/format/spanishDateNames';
import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const COLUMNS = 3;
const FULL_WIDTH_PERCENT = 100;
const MONTH_CELL_HEIGHT = 52;
const MONTH_MARK_WIDTH = 84;
const MONTH_MARK_HEIGHT = 48;
const CURRENT_RING_WIDTH = 1;
const SELECTED_MONTH_FONT_WEIGHT = '500';

type CalendarMonthGridProps = {
  year: number;
  selectedDate: string;
  today: string;
  range: DateRange;
  /** Receives the first day of the chosen month. */
  onSelectMonth: (monthStart: string) => void;
};

/**
 * The twelve months of a year, to jump far without tapping the arrow many times. The month of
 * the selected date is a black pill, the current month has a ring, and a month without any day
 * that can be chosen is grey.
 */
export function CalendarMonthGrid({
  year,
  selectedDate,
  today,
  range,
  onSelectMonth,
}: CalendarMonthGridProps) {
  return (
    <View style={styles.grid}>
      {MONTH_ABBREVIATIONS.map((abbreviation, index) => {
        const monthStart = addMonths(firstMonthOfYear(year), index);
        const isSelected = isSameMonth(monthStart, selectedDate);
        const isDisabled = !hasSelectableDay(monthStart, range);
        const isCurrent = isSameMonth(monthStart, today) && !isDisabled;

        return (
          <Pressable
            key={monthStart}
            style={styles.cell}
            disabled={isDisabled}
            onPress={() => onSelectMonth(monthStart)}
            accessibilityRole="button"
            accessibilityLabel={formatMonthAndYear(monthStart)}
            accessibilityState={{ selected: isSelected, disabled: isDisabled }}
          >
            <View
              style={[
                styles.mark,
                isSelected && styles.selectedMark,
                !isSelected && isCurrent && styles.currentMark,
              ]}
            >
              <Text
                style={[
                  styles.month,
                  isSelected && styles.selectedMonth,
                  !isSelected && isDisabled && styles.disabledMonth,
                ]}
              >
                {abbreviation}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.xs,
    paddingVertical: spacing.md,
  },
  cell: {
    width: `${FULL_WIDTH_PERCENT / COLUMNS}%`,
    height: MONTH_CELL_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mark: {
    width: MONTH_MARK_WIDTH,
    height: MONTH_MARK_HEIGHT,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedMark: {
    backgroundColor: colors.surfaceInverse,
  },
  currentMark: {
    borderWidth: CURRENT_RING_WIDTH,
    borderColor: colors.text,
  },
  month: {
    ...typography.secondary,
    color: colors.text,
  },
  selectedMonth: {
    color: colors.textOnInverse,
    fontWeight: SELECTED_MONTH_FONT_WEIGHT,
  },
  disabledMonth: {
    color: colors.textDisabled,
  },
});
