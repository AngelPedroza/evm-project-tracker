import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { formatDateOnly } from '@/shared/format/formatDateOnly';
import { CalendarDialog } from '@/shared/forms/CalendarDialog';
import { CalendarIcon } from '@/shared/forms/CalendarIcon';
import type { CalendarReference } from '@/shared/forms/calendarMarkedDates';
import { FieldFrame } from '@/shared/forms/FieldFrame';
import { fieldBoxStyles } from '@/shared/forms/fieldStyles';
import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

const PLACEHOLDER = 'Elegir fecha';
const NOT_CHOSEN_LABEL = 'sin elegir';
const CHANGE_LABEL = 'Cambiar';

type DateFieldProps = {
  label: string;
  /** The API's `YYYY-MM-DD` text, or `null` while no date has been chosen. */
  value: string | null;
  onChange: (date: string) => void;
  /** Shown under the field, with a red line under the box. */
  error?: string;
  /** Only the red line, when the message is shown elsewhere (under a pair of date fields). */
  invalid?: boolean;
  /** The days outside these limits are grey in the calendar and cannot be chosen. */
  minDate?: string;
  maxDate?: string;
  /** A line in the calendar under the selected date, for example the project's dates. */
  calendarNote?: string;
  /** A day the calendar marks with a grey circle, for example "Inicio del proyecto". */
  reference?: CalendarReference;
};

/** Shows the chosen date (`16 dic 2026`) and opens the common calendar to change it. */
export function DateField({
  label,
  value,
  onChange,
  error,
  invalid = false,
  minDate,
  maxDate,
  calendarNote,
  reference,
}: DateFieldProps) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const shownDate = value === null ? null : formatDateOnly(value);

  const accept = (date: string) => {
    setIsCalendarOpen(false);
    onChange(date);
  };

  return (
    <FieldFrame label={label} error={error}>
      <Pressable
        style={[
          fieldBoxStyles.box,
          styles.box,
          (invalid || Boolean(error)) && fieldBoxStyles.invalid,
        ]}
        onPress={() => setIsCalendarOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${shownDate ?? NOT_CHOSEN_LABEL}. ${CHANGE_LABEL}`}
      >
        <Text style={shownDate === null ? styles.placeholder : styles.value}>
          {shownDate ?? PLACEHOLDER}
        </Text>
        <CalendarIcon />
      </Pressable>
      {isCalendarOpen ? (
        <CalendarDialog
          title={label}
          initialDate={value}
          minDate={minDate}
          maxDate={maxDate}
          note={calendarNote}
          reference={reference}
          onCancel={() => setIsCalendarOpen(false)}
          onAccept={accept}
        />
      ) : null}
    </FieldFrame>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  value: {
    ...typography.body,
    color: colors.text,
  },
  placeholder: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
