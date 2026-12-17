import { formatDateOnly } from '@/shared/format/formatDateOnly';
import { TODAY_LABEL } from '@/shared/format/spanishDateNames';

/** The values `react-native-calendars` gives as a day's `state`. */
const TODAY_STATE = 'today';
const DISABLED_STATE = 'disabled';
const LABEL_SEPARATOR = ', ';

/** The part of a `markedDates` entry a day reads. `buildMarkedDates` writes it. */
export type CalendarDayMarking = {
  selected?: boolean;
  marked?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
};

/** What `CalendarDay` draws for one day and what screen readers say about it. */
type CalendarDayLook = {
  isSelected: boolean;
  isDisabled: boolean;
  hasReferenceCircle: boolean;
  hasTodayRing: boolean;
  isNumberGrey: boolean;
  accessibilityLabel: string;
};

/** For example "16 dic 2026, Hoy, Inicio del proyecto". */
function dayAccessibilityLabel(date: string, isToday: boolean, markingLabel?: string): string {
  return [formatDateOnly(date), isToday ? TODAY_LABEL : null, markingLabel]
    .filter(Boolean)
    .join(LABEL_SEPARATOR);
}

/**
 * Decides how one day of the calendar looks. In order of priority: the selected day is a black
 * circle, the reference day a grey circle, a day that cannot be chosen is grey text, and today
 * has a ring.
 */
export function calendarDayLook(
  date: string,
  state: string | undefined,
  marking: CalendarDayMarking = {},
): CalendarDayLook {
  const isSelected = marking.selected === true;
  const isDisabled = marking.disabled ?? state === DISABLED_STATE;
  const isToday = state === TODAY_STATE && !isDisabled;
  const hasReferenceCircle = !isSelected && marking.marked === true;
  const hasNoCircle = !isSelected && !hasReferenceCircle;

  return {
    isSelected,
    isDisabled,
    hasReferenceCircle,
    hasTodayRing: hasNoCircle && isToday,
    isNumberGrey: hasNoCircle && isDisabled,
    accessibilityLabel: dayAccessibilityLabel(date, isToday, marking.accessibilityLabel),
  };
}
