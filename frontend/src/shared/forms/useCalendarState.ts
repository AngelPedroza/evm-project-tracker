import { useState } from 'react';

import {
  clampToRange,
  type DateRange,
  monthStartOf,
  todayDateOnly,
} from '@/shared/forms/calendarDates';

/** The days of one month, or the twelve months of one year to jump faster. */
type CalendarView = 'days' | 'months';

/**
 * What the calendar remembers while it is open: the selected day, the month on screen and
 * whether it shows days or months. When the field is empty it starts on today, or on the
 * closest day that can be chosen.
 */
export function useCalendarState(initialDate: string | null, range: DateRange) {
  const [today] = useState(todayDateOnly);
  const [selectedDate, setSelectedDate] = useState(() => initialDate ?? clampToRange(today, range));
  const [visibleMonth, setVisibleMonth] = useState(() => monthStartOf(selectedDate));
  const [view, setView] = useState<CalendarView>('days');

  /** Choosing a month in the months view goes back to the days, on that month. */
  const pickMonth = (monthStart: string) => {
    setVisibleMonth(monthStart);
    setView('days');
  };

  return {
    today,
    selectedDate,
    visibleMonth,
    isShowingDays: view === 'days',
    selectDay: setSelectedDate,
    showMonth: setVisibleMonth,
    openMonths: () => setView('months'),
    pickMonth,
  };
}
