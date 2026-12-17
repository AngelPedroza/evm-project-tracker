import type { CalendarProps } from 'react-native-calendars';

type MarkedDates = NonNullable<CalendarProps['markedDates']>;

/** A day the calendar shows as a reference, for example "Inicio del proyecto". */
export type CalendarReference = {
  date: string;
  label: string;
};

type CalendarMarks = {
  selectedDate: string;
  today: string;
  isTodaySelectable: boolean;
  reference?: CalendarReference;
};

/**
 * The `markedDates` that `CalendarDay` reads: the selected day, the reference day and,
 * when today cannot be chosen, today as disabled (the library would show it as today).
 */
export function buildMarkedDates({
  selectedDate,
  today,
  isTodaySelectable,
  reference,
}: CalendarMarks): MarkedDates {
  const marks: MarkedDates = {};
  if (!isTodaySelectable) {
    marks[today] = { disabled: true };
  }
  if (reference) {
    marks[reference.date] = {
      ...marks[reference.date],
      marked: true,
      accessibilityLabel: reference.label,
    };
  }
  marks[selectedDate] = { ...marks[selectedDate], selected: true };
  return marks;
}
