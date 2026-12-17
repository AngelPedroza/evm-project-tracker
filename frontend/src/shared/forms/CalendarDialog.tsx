import { StyleSheet } from 'react-native';

import '@/shared/forms/calendarLocale';
import { CalendarDaysView } from '@/shared/forms/CalendarDaysView';
import { CalendarHeading } from '@/shared/forms/CalendarHeading';
import { CalendarMonthsView } from '@/shared/forms/CalendarMonthsView';
import type { DateRange } from '@/shared/forms/calendarDates';
import type { CalendarReference } from '@/shared/forms/calendarMarkedDates';
import { useCalendarState } from '@/shared/forms/useCalendarState';
import { spacing } from '@/shared/theme/spacing';
import { Dialog } from '@/shared/ui/Dialog';

const CANCEL_LABEL = 'Cancelar';
const ACCEPT_LABEL = 'Aceptar';

type CalendarDialogProps = {
  /** The field's label, for example "Fecha de inicio". */
  title: string;
  /** The field's current date. When it is empty the calendar starts on today. */
  initialDate: string | null;
  minDate?: string;
  maxDate?: string;
  /** A line under the heading, for example the project's dates. */
  note?: string;
  reference?: CalendarReference;
  onCancel: () => void;
  onAccept: (date: string) => void;
};

/**
 * The calendar common to every date field. Tapping a day selects it without closing;
 * "Cancelar" closes without changes and "Aceptar" returns the selected `YYYY-MM-DD`.
 */
export function CalendarDialog({
  title,
  initialDate,
  minDate,
  maxDate,
  note,
  reference,
  onCancel,
  onAccept,
}: CalendarDialogProps) {
  const range: DateRange = { minDate, maxDate };
  const calendar = useCalendarState(initialDate, range);

  return (
    <Dialog
      visible
      cancelLabel={CANCEL_LABEL}
      confirmLabel={ACCEPT_LABEL}
      onCancel={onCancel}
      onConfirm={() => onAccept(calendar.selectedDate)}
      style={styles.dialog}
    >
      <CalendarHeading title={title} selectedDate={calendar.selectedDate} note={note} />
      {calendar.isShowingDays ? (
        <CalendarDaysView
          visibleMonth={calendar.visibleMonth}
          selectedDate={calendar.selectedDate}
          today={calendar.today}
          range={range}
          reference={reference}
          onShowMonth={calendar.showMonth}
          onSelectDay={calendar.selectDay}
          onOpenMonths={calendar.openMonths}
        />
      ) : (
        <CalendarMonthsView
          visibleMonth={calendar.visibleMonth}
          selectedDate={calendar.selectedDate}
          today={calendar.today}
          range={range}
          onShowMonth={calendar.showMonth}
          onPickMonth={calendar.pickMonth}
        />
      )}
    </Dialog>
  );
}

const styles = StyleSheet.create({
  dialog: {
    marginHorizontal: spacing.xxxl,
    gap: spacing.md,
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
});
