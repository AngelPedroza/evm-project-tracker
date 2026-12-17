import { StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';

import { formatMonthAndYear } from '@/shared/format/formatDateOnly';
import { CalendarDay } from '@/shared/forms/CalendarDay';
import { CalendarLegend } from '@/shared/forms/CalendarLegend';
import { CalendarNavigation } from '@/shared/forms/CalendarNavigation';
import { CalendarWeekdayNames } from '@/shared/forms/CalendarWeekdayNames';
import {
  addMonths,
  type DateRange,
  hasSelectableDay,
  isWithinRange,
} from '@/shared/forms/calendarDates';
import {
  buildLegend,
  buildMarkedDates,
  type CalendarMarks,
  type CalendarReference,
} from '@/shared/forms/calendarMarkedDates';
import { colors } from '@/shared/theme/colors';

const MONDAY = 1;
const NO_WEEK_MARGIN = 0;
const NO_PADDING = 0;
const MONTH_PICKER_INDICATOR = '▾';
const PREVIOUS_MONTH_LABEL = 'Mes anterior';
const NEXT_MONTH_LABEL = 'Mes siguiente';

const CALENDAR_THEME = {
  calendarBackground: colors.background,
  weekVerticalMargin: NO_WEEK_MARGIN,
};

type CalendarDaysViewProps = {
  /** The first day of the month on screen. */
  visibleMonth: string;
  selectedDate: string;
  today: string;
  range: DateRange;
  reference?: CalendarReference;
  /** The arrows move to the month before or after. */
  onShowMonth: (monthStart: string) => void;
  onSelectDay: (date: string) => void;
  /** Tapping the month's name opens the twelve months of its year. */
  onOpenMonths: () => void;
};

/** The days of one month: the month's name with its arrows, the grid and the legend. */
export function CalendarDaysView({
  visibleMonth,
  selectedDate,
  today,
  range,
  reference,
  onShowMonth,
  onSelectDay,
  onOpenMonths,
}: CalendarDaysViewProps) {
  const previousMonth = addMonths(visibleMonth, -1);
  const nextMonth = addMonths(visibleMonth, 1);
  const marks: CalendarMarks = {
    selectedDate,
    today,
    isTodaySelectable: isWithinRange(today, range),
    reference,
  };

  return (
    <>
      <CalendarNavigation
        label={`${formatMonthAndYear(visibleMonth)} ${MONTH_PICKER_INDICATOR}`}
        onPressLabel={onOpenMonths}
        previousLabel={PREVIOUS_MONTH_LABEL}
        nextLabel={NEXT_MONTH_LABEL}
        canGoPrevious={hasSelectableDay(previousMonth, range)}
        canGoNext={hasSelectableDay(nextMonth, range)}
        onPrevious={() => onShowMonth(previousMonth)}
        onNext={() => onShowMonth(nextMonth)}
      />
      <Calendar
        initialDate={visibleMonth}
        minDate={range.minDate}
        maxDate={range.maxDate}
        firstDay={MONDAY}
        hideExtraDays
        markedDates={buildMarkedDates(marks)}
        onDayPress={(day) => onSelectDay(day.dateString)}
        dayComponent={CalendarDay}
        customHeader={CalendarWeekdayNames}
        theme={CALENDAR_THEME}
        style={styles.calendar}
      />
      <CalendarLegend {...buildLegend(marks, visibleMonth)} />
    </>
  );
}

const styles = StyleSheet.create({
  calendar: {
    paddingLeft: NO_PADDING,
    paddingRight: NO_PADDING,
  },
});
