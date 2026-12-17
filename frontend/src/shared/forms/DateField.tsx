import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { formatDateOnly } from '@/shared/format/formatDateOnly';
import { CalendarDialog } from '@/shared/forms/CalendarDialog';
import type { CalendarReference } from '@/shared/forms/calendarMarkedDates';
import { FieldFrame } from '@/shared/forms/FieldFrame';
import { fieldBoxStyles } from '@/shared/forms/fieldStyles';
import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

const PLACEHOLDER = 'Elegir fecha';
const NOT_CHOSEN_LABEL = 'sin elegir';
const CHANGE_LABEL = 'Cambiar';
const ICON_SIZE = 20;
const ICON_VIEW_BOX = '0 0 20 20';
const ICON_STROKE_WIDTH = 1.6;
const ICON_NO_FILL = 'none';
/** A rounded page with a top band and two rings, the design's calendar icon. */
const CALENDAR_ICON_PATH =
  'M5 4.5h10a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2zM3 8.5h14M7 2.5v4M13 2.5v4';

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
        <Svg
          width={ICON_SIZE}
          height={ICON_SIZE}
          viewBox={ICON_VIEW_BOX}
          fill={ICON_NO_FILL}
          stroke={colors.textSecondary}
          strokeWidth={ICON_STROKE_WIDTH}
        >
          <Path d={CALENDAR_ICON_PATH} />
        </Svg>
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
