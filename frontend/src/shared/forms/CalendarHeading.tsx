import { StyleSheet, Text } from 'react-native';

import { formatDateWithWeekday } from '@/shared/format/formatDateOnly';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type CalendarHeadingProps = {
  /** The field's label, for example "Fecha de inicio". */
  title: string;
  selectedDate: string;
  /** A line under the date, for example the project's dates. */
  note?: string;
};

/** The top of the calendar: the field's label, the selected date in large and the note. */
export function CalendarHeading({ title, selectedDate, note }: CalendarHeadingProps) {
  return (
    <>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.selectedDate}>{formatDateWithWeekday(selectedDate)}</Text>
      {note ? <Text style={styles.note}>{note}</Text> : null}
    </>
  );
}

const styles = StyleSheet.create({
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
});
