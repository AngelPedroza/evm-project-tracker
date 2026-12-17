import { StyleSheet, View } from 'react-native';

import { DateField } from '@/shared/forms/DateField';
import { FieldMessages } from '@/shared/forms/FieldMessages';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { TextField } from '@/shared/forms/TextField';
import { spacing } from '@/shared/theme/spacing';

import { nextDay } from '@/shared/format/nextDay';
import type { ProjectFormValues } from './projectFormValues';
import type { ProjectFormChange } from './useProjectForm';

const NAME_LABEL = 'Nombre del proyecto';
const START_DATE_LABEL = 'Fecha de inicio';
const END_DATE_LABEL = 'Fecha de fin';
const START_DATE_HELP = 'El inicio puede ser una fecha pasada si el proyecto ya empezó.';

type ProjectFormProps = {
  values: ProjectFormValues;
  /** One message per field, named as the API names them: `name`, `startDate` and `endDate`. */
  errors: FieldErrorMessages;
  onChange: ProjectFormChange;
};

/**
 * The name and the dates of a project. It shows the values and messages it receives:
 * it does not validate or save anything. The two dates share one message under them.
 */
export function ProjectForm({ values, errors, onChange }: ProjectFormProps) {
  const { startDate } = values;

  return (
    <View style={styles.form}>
      <TextField
        label={NAME_LABEL}
        value={values.name}
        onChangeText={(name) => onChange('name', name)}
        error={errors.name}
      />
      <View style={styles.dates}>
        <View style={styles.datePair}>
          <View style={styles.dateColumn}>
            <DateField
              label={START_DATE_LABEL}
              value={startDate}
              onChange={(date) => onChange('startDate', date)}
              invalid={Boolean(errors.startDate)}
            />
          </View>
          <View style={styles.dateColumn}>
            <DateField
              label={END_DATE_LABEL}
              value={values.endDate}
              onChange={(date) => onChange('endDate', date)}
              invalid={Boolean(errors.endDate)}
              minDate={startDate === null ? undefined : nextDay(startDate)}
              reference={
                startDate === null ? undefined : { date: startDate, label: START_DATE_LABEL }
              }
            />
          </View>
        </View>
        <FieldMessages error={errors.startDate ?? errors.endDate} helpText={START_DATE_HELP} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.xxl,
  },
  dates: {
    gap: spacing.sm,
  },
  datePair: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  dateColumn: {
    flex: 1,
  },
});
