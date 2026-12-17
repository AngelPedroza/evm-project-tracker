import { StyleSheet, View } from 'react-native';

import type { DateOnly } from '@/shared/api/types';
import { formatDateOnly } from '@/shared/format/formatDateOnly';
import type { CalendarReference } from '@/shared/forms/calendarMarkedDates';
import { DateField } from '@/shared/forms/DateField';
import { FieldMessages } from '@/shared/forms/FieldMessages';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { spacing } from '@/shared/theme/spacing';

import { nextDay } from '@/shared/format/nextDay';

const START_DATE_LABEL = 'Fecha de inicio';
const END_DATE_LABEL = 'Fecha de fin';
const PROJECT_START_LABEL = 'Inicio del proyecto';

type ActivityDates = {
  startDate: DateOnly | null;
  endDate: DateOnly | null;
};

type ActivityDateFieldsProps = ActivityDates & {
  onChange: (change: Partial<ActivityDates>) => void;
  errors: FieldErrorMessages;
  projectStartDate: DateOnly;
  projectEndDate: DateOnly;
};

/**
 * The start and end dates side by side, with one message under both. The calendars only
 * let the user pick days of the project, and the end only days after the start.
 */
export function ActivityDateFields({
  startDate,
  endDate,
  onChange,
  errors,
  projectStartDate,
  projectEndDate,
}: ActivityDateFieldsProps) {
  const projectDates = `del ${formatDateOnly(projectStartDate)} al ${formatDateOnly(projectEndDate)}`;
  const calendarNote = `Solo se pueden elegir días dentro del proyecto: ${projectDates}.`;
  const helpText = `Dentro del proyecto: ${projectDates}. No se pueden cambiar después de crear la actividad.`;
  const projectStart: CalendarReference = { date: projectStartDate, label: PROJECT_START_LABEL };
  const endReference: CalendarReference =
    startDate === null ? projectStart : { date: startDate, label: START_DATE_LABEL };

  return (
    <View style={styles.pair}>
      <View style={styles.row}>
        <View style={styles.field}>
          <DateField
            label={START_DATE_LABEL}
            value={startDate}
            onChange={(date) => onChange({ startDate: date })}
            invalid={Boolean(errors.startDate)}
            minDate={projectStartDate}
            maxDate={projectEndDate}
            calendarNote={calendarNote}
            reference={projectStart}
          />
        </View>
        <View style={styles.field}>
          <DateField
            label={END_DATE_LABEL}
            value={endDate}
            onChange={(date) => onChange({ endDate: date })}
            invalid={Boolean(errors.endDate)}
            minDate={nextDay(startDate ?? projectStartDate)}
            maxDate={projectEndDate}
            calendarNote={calendarNote}
            reference={endReference}
          />
        </View>
      </View>
      <FieldMessages error={errors.startDate ?? errors.endDate} helpText={helpText} />
    </View>
  );
}

const styles = StyleSheet.create({
  pair: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  field: {
    flex: 1,
  },
});
