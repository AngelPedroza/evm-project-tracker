import type { DateOnly } from '@/shared/api/types';
import { CURRENCY_CODE } from '@/shared/format/formatMoney';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { NumberField } from '@/shared/forms/NumberField';
import { TextField } from '@/shared/forms/TextField';

import { ActivityDateFields } from './ActivityDateFields';
import { ProgressFields } from './ProgressFields';
import type { ProgressValues } from './readProgressInput';

const NAME_LABEL = 'Nombre de la actividad';
const BAC_LABEL = 'Presupuesto de la actividad';
const BAC_HELP =
  'Es el BAC. Debe ser mayor que 0. No se puede cambiar después de crear la actividad.';
const PROGRESS_HELP_TEXTS: ProgressValues = {
  percentComplete: 'De 0 a 100. Lo completado hasta hoy.',
  actualCost: 'Es el AC: lo gastado hasta hoy. Si aún no hay gasto, escribe 0.',
};

/** What the user typed or picked, before it is read as the API's `ActivityInput`. */
export type ActivityFormValues = ProgressValues & {
  name: string;
  bac: string;
  startDate: DateOnly | null;
  endDate: DateOnly | null;
};

type ActivityFormProps = {
  values: ActivityFormValues;
  onChange: (change: Partial<ActivityFormValues>) => void;
  errors: FieldErrorMessages;
  projectStartDate: DateOnly;
  projectEndDate: DateOnly;
};

/** The fields of a new activity: name, budget, dates and its first progress update. */
export function ActivityForm({
  values,
  onChange,
  errors,
  projectStartDate,
  projectEndDate,
}: ActivityFormProps) {
  return (
    <>
      <TextField
        label={NAME_LABEL}
        value={values.name}
        onChangeText={(name) => onChange({ name })}
        error={errors.name}
      />
      <NumberField
        label={BAC_LABEL}
        value={values.bac}
        onChangeText={(bac) => onChange({ bac })}
        error={errors.bac}
        helpText={BAC_HELP}
        leadingText={CURRENCY_CODE}
      />
      <ActivityDateFields
        startDate={values.startDate}
        endDate={values.endDate}
        onChange={onChange}
        errors={errors}
        projectStartDate={projectStartDate}
        projectEndDate={projectEndDate}
      />
      <ProgressFields
        values={{ percentComplete: values.percentComplete, actualCost: values.actualCost }}
        onChange={onChange}
        errors={errors}
        helpTexts={PROGRESS_HELP_TEXTS}
      />
    </>
  );
}
