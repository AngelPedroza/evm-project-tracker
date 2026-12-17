import type { CalendarProps } from 'react-native-calendars';

import { isSameMonth } from '@/shared/forms/calendarDates';

type MarkedDates = NonNullable<CalendarProps['markedDates']>;

/** A day the calendar shows as a reference, for example "Inicio del proyecto". */
export type CalendarReference = {
  date: string;
  label: string;
};

export type CalendarMarks = {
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

/** What `CalendarLegend` explains. */
type CalendarLegendKeys = {
  showToday: boolean;
  referenceLabel: string | null;
};

/**
 * The legend explains only the marks the month on screen shows. Today's ring shows when today
 * can be chosen and is neither the selected day nor the reference day. The reference day's grey
 * circle shows when it is not the selected day, which is a black circle.
 */
export function buildLegend(
  { selectedDate, today, isTodaySelectable, reference }: CalendarMarks,
  visibleMonth: string,
): CalendarLegendKeys {
  const isTodayRingVisible =
    isTodaySelectable &&
    isSameMonth(today, visibleMonth) &&
    today !== selectedDate &&
    today !== reference?.date;
  const isReferenceVisible =
    reference !== undefined &&
    isSameMonth(reference.date, visibleMonth) &&
    reference.date !== selectedDate;

  return {
    showToday: isTodayRingVisible,
    referenceLabel: isReferenceVisible ? reference.label : null,
  };
}
