import { parseDateOnly } from '@/shared/format/dateOnly';
import { CalendarMonthGrid } from '@/shared/forms/CalendarMonthGrid';
import { CalendarNavigation } from '@/shared/forms/CalendarNavigation';
import {
  addYears,
  type DateRange,
  firstMonthOfYear,
  hasSelectableDay,
  lastMonthOfYear,
} from '@/shared/forms/calendarDates';

const PREVIOUS_YEAR_LABEL = 'Año anterior';
const NEXT_YEAR_LABEL = 'Año siguiente';

type CalendarMonthsViewProps = {
  /** The first day of the month on screen. Its year is the one shown. */
  visibleMonth: string;
  selectedDate: string;
  today: string;
  range: DateRange;
  /** The arrows move to the same month of the year before or after. */
  onShowMonth: (monthStart: string) => void;
  onPickMonth: (monthStart: string) => void;
};

/** The twelve months of one year: the year with its arrows, and the grid of months. */
export function CalendarMonthsView({
  visibleMonth,
  selectedDate,
  today,
  range,
  onShowMonth,
  onPickMonth,
}: CalendarMonthsViewProps) {
  const { year } = parseDateOnly(visibleMonth);

  return (
    <>
      <CalendarNavigation
        label={String(year)}
        previousLabel={PREVIOUS_YEAR_LABEL}
        nextLabel={NEXT_YEAR_LABEL}
        canGoPrevious={hasSelectableDay(lastMonthOfYear(year - 1), range)}
        canGoNext={hasSelectableDay(firstMonthOfYear(year + 1), range)}
        onPrevious={() => onShowMonth(addYears(visibleMonth, -1))}
        onNext={() => onShowMonth(addYears(visibleMonth, 1))}
      />
      <CalendarMonthGrid
        year={year}
        selectedDate={selectedDate}
        today={today}
        range={range}
        onSelectMonth={onPickMonth}
      />
    </>
  );
}
