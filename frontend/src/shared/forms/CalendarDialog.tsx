import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';

import '@/shared/forms/calendarLocale';
import { CalendarDay } from '@/shared/forms/CalendarDay';
import { CalendarLegend } from '@/shared/forms/CalendarLegend';
import { CalendarMonthGrid } from '@/shared/forms/CalendarMonthGrid';
import { CalendarNavigation } from '@/shared/forms/CalendarNavigation';
import { CalendarWeekdayNames } from '@/shared/forms/CalendarWeekdayNames';
import {
  addMonths,
  addYears,
  clampToRange,
  type DateRange,
  firstMonthOfYear,
  hasSelectableDay,
  isSameMonth,
  isWithinRange,
  lastMonthOfYear,
  monthStartOf,
  todayDateOnly,
} from '@/shared/forms/calendarDates';
import { buildMarkedDates, type CalendarReference } from '@/shared/forms/calendarMarkedDates';
import { parseDateOnly } from '@/shared/format/dateOnly';
import { formatDateWithWeekday, formatMonthAndYear } from '@/shared/format/formatDateOnly';
import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const MONDAY = 1;
const NO_WEEK_MARGIN = 0;
const NO_PADDING = 0;
const MONTH_PICKER_INDICATOR = '▾';
const CANCEL_LABEL = 'Cancelar';
const ACCEPT_LABEL = 'Aceptar';
const PREVIOUS_MONTH_LABEL = 'Mes anterior';
const NEXT_MONTH_LABEL = 'Mes siguiente';
const PREVIOUS_YEAR_LABEL = 'Año anterior';
const NEXT_YEAR_LABEL = 'Año siguiente';

const CALENDAR_THEME = {
  calendarBackground: colors.background,
  weekVerticalMargin: NO_WEEK_MARGIN,
};

/** The days of one month, or the twelve months of one year to jump faster. */
type CalendarView = 'days' | 'months';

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
  const [today] = useState(todayDateOnly);
  const [selectedDate, setSelectedDate] = useState(() => initialDate ?? clampToRange(today, range));
  const [visibleMonth, setVisibleMonth] = useState(() => monthStartOf(selectedDate));
  const [view, setView] = useState<CalendarView>('days');

  const { year } = parseDateOnly(visibleMonth);
  const isTodaySelectable = isWithinRange(today, range);
  const isReferenceVisible =
    reference !== undefined &&
    isSameMonth(reference.date, visibleMonth) &&
    reference.date !== selectedDate;
  const isTodayRingVisible =
    isTodaySelectable &&
    isSameMonth(today, visibleMonth) &&
    today !== selectedDate &&
    today !== reference?.date;

  const showMonth = (monthStart: string) => {
    setVisibleMonth(monthStart);
    setView('days');
  };

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={styles.dialog} accessibilityViewIsModal>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          <Text style={styles.selectedDate}>{formatDateWithWeekday(selectedDate)}</Text>
          {note ? <Text style={styles.note}>{note}</Text> : null}

          {view === 'days' ? (
            <>
              <CalendarNavigation
                label={`${formatMonthAndYear(visibleMonth)} ${MONTH_PICKER_INDICATOR}`}
                onPressLabel={() => setView('months')}
                previousLabel={PREVIOUS_MONTH_LABEL}
                nextLabel={NEXT_MONTH_LABEL}
                canGoPrevious={hasSelectableDay(addMonths(visibleMonth, -1), range)}
                canGoNext={hasSelectableDay(addMonths(visibleMonth, 1), range)}
                onPrevious={() => setVisibleMonth(addMonths(visibleMonth, -1))}
                onNext={() => setVisibleMonth(addMonths(visibleMonth, 1))}
              />
              <Calendar
                initialDate={visibleMonth}
                minDate={minDate}
                maxDate={maxDate}
                firstDay={MONDAY}
                hideExtraDays
                markedDates={buildMarkedDates({
                  selectedDate,
                  today,
                  isTodaySelectable,
                  reference,
                })}
                onDayPress={(day) => setSelectedDate(day.dateString)}
                dayComponent={CalendarDay}
                customHeader={CalendarWeekdayNames}
                theme={CALENDAR_THEME}
                style={styles.calendar}
              />
              <CalendarLegend
                showToday={isTodayRingVisible}
                referenceLabel={isReferenceVisible ? reference.label : null}
              />
            </>
          ) : (
            <>
              <CalendarNavigation
                label={String(year)}
                previousLabel={PREVIOUS_YEAR_LABEL}
                nextLabel={NEXT_YEAR_LABEL}
                canGoPrevious={hasSelectableDay(lastMonthOfYear(year - 1), range)}
                canGoNext={hasSelectableDay(firstMonthOfYear(year + 1), range)}
                onPrevious={() => setVisibleMonth(addYears(visibleMonth, -1))}
                onNext={() => setVisibleMonth(addYears(visibleMonth, 1))}
              />
              <CalendarMonthGrid
                year={year}
                selectedDate={selectedDate}
                today={today}
                range={range}
                onSelectMonth={showMonth}
              />
            </>
          )}

          <View style={styles.actions}>
            <Pressable style={styles.action} accessibilityRole="button" onPress={onCancel}>
              <Text style={styles.actionLabel}>{CANCEL_LABEL}</Text>
            </Pressable>
            <Pressable
              style={styles.action}
              accessibilityRole="button"
              onPress={() => onAccept(selectedDate)}
            >
              <Text style={styles.actionLabel}>{ACCEPT_LABEL}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxxl,
    backgroundColor: colors.overlay,
  },
  dialog: {
    width: '100%',
    gap: spacing.md,
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.secondary,
    color: colors.textSecondary,
    paddingHorizontal: spacing.xs,
  },
  selectedDate: {
    ...typography.calendarDate,
    color: colors.text,
    paddingHorizontal: spacing.xs,
  },
  note: {
    ...typography.caption,
    color: colors.textSecondary,
    paddingHorizontal: spacing.xs,
  },
  calendar: {
    paddingLeft: NO_PADDING,
    paddingRight: NO_PADDING,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.xs,
  },
  action: {
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    ...typography.textButton,
    color: colors.text,
  },
});
