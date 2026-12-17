import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { DateData } from 'react-native-calendars';

import { TODAY_LABEL } from '@/shared/forms/calendarLocale';
import { formatDateOnly } from '@/shared/format/formatDateOnly';
import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

const DAY_CELL_HEIGHT = 44;
const DAY_MARK_SIZE = 40;
const TODAY_RING_WIDTH = 1;
const TODAY_STATE = 'today';
const DISABLED_STATE = 'disabled';
const LABEL_SEPARATOR = ', ';
const SELECTED_DAY_FONT_WEIGHT = '500';

/** The part of a `markedDates` entry this day reads. `buildMarkedDates` writes it. */
type CalendarDayMarking = {
  selected?: boolean;
  marked?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
};

/** The props `react-native-calendars` gives a `dayComponent`. */
type CalendarDayProps = {
  date?: DateData;
  state?: string;
  marking?: CalendarDayMarking;
  onPress?: (date?: DateData) => void;
};

/**
 * One day of the calendar grid. In order of priority: the selected day is a black circle, the
 * reference day a grey circle, a day that cannot be chosen is grey text, and today has a ring.
 */
export function CalendarDay({ date, state, marking, onPress }: CalendarDayProps) {
  if (!date) {
    return null;
  }

  const isSelected = marking?.selected === true;
  const isReference = marking?.marked === true;
  const isDisabled = marking?.disabled ?? state === DISABLED_STATE;
  const isToday = state === TODAY_STATE && !isDisabled;
  const accessibilityLabel = [
    formatDateOnly(date.dateString),
    isToday ? TODAY_LABEL : null,
    marking?.accessibilityLabel,
  ]
    .filter(Boolean)
    .join(LABEL_SEPARATOR);

  return (
    <Pressable
      style={styles.cell}
      disabled={isDisabled}
      onPress={() => onPress?.(date)}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: isSelected, disabled: isDisabled }}
    >
      <View
        style={[
          styles.mark,
          isSelected && styles.selectedMark,
          !isSelected && isReference && styles.referenceMark,
          !isSelected && !isReference && isToday && styles.todayMark,
        ]}
      >
        <Text
          style={[
            styles.day,
            isSelected && styles.selectedDay,
            !isSelected && !isReference && isDisabled && styles.disabledDay,
          ]}
        >
          {date.day}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cell: {
    alignSelf: 'stretch',
    height: DAY_CELL_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mark: {
    width: DAY_MARK_SIZE,
    height: DAY_MARK_SIZE,
    borderRadius: DAY_MARK_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedMark: {
    backgroundColor: colors.surfaceInverse,
  },
  referenceMark: {
    backgroundColor: colors.border,
  },
  todayMark: {
    borderWidth: TODAY_RING_WIDTH,
    borderColor: colors.text,
  },
  day: {
    ...typography.secondary,
    color: colors.text,
  },
  selectedDay: {
    color: colors.textOnInverse,
    fontWeight: SELECTED_DAY_FONT_WEIGHT,
  },
  disabledDay: {
    color: colors.textDisabled,
  },
});
