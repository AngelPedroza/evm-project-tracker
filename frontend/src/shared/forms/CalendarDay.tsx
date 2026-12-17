import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { DateData } from 'react-native-calendars';
import { type CalendarDayMarking, calendarDayLook } from '@/shared/forms/calendarDayLook';
import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

const DAY_CELL_HEIGHT = 44;
const DAY_MARK_SIZE = 40;
const TODAY_RING_WIDTH = 1;
const SELECTED_DAY_FONT_WEIGHT = '500';

/** The props `react-native-calendars` gives a `dayComponent`. */
type CalendarDayProps = {
  date?: DateData;
  state?: string;
  marking?: CalendarDayMarking;
  onPress?: (date?: DateData) => void;
};

/** One day of the calendar grid. `calendarDayLook` decides its circle, ring and color. */
export function CalendarDay({ date, state, marking, onPress }: CalendarDayProps) {
  if (!date) {
    return null;
  }

  const look = calendarDayLook(date.dateString, state, marking);

  return (
    <Pressable
      style={styles.cell}
      disabled={look.isDisabled}
      onPress={() => onPress?.(date)}
      accessibilityRole="button"
      accessibilityLabel={look.accessibilityLabel}
      accessibilityState={{ selected: look.isSelected, disabled: look.isDisabled }}
    >
      <View
        style={[
          styles.mark,
          look.isSelected && styles.selectedMark,
          look.hasReferenceCircle && styles.referenceMark,
          look.hasTodayRing && styles.todayMark,
        ]}
      >
        <Text
          style={[
            styles.day,
            look.isSelected && styles.selectedDay,
            look.isNumberGrey && styles.disabledDay,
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
