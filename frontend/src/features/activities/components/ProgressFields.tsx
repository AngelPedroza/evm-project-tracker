import { CURRENCY_CODE } from '@/shared/format/formatMoney';
import { PERCENT_SYMBOL } from '@/shared/format/formatPercent';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { NumberField } from '@/shared/forms/NumberField';

import type { ProgressValues } from './readProgressInput';

const PERCENT_COMPLETE_LABEL = 'Avance real';
const ACTUAL_COST_LABEL = 'Costo real';
const MAX_PERCENT_COMPLETE = 100;

type ProgressFieldsProps = {
  values: ProgressValues;
  onChange: (change: Partial<ProgressValues>) => void;
  errors: FieldErrorMessages;
  /** The line under each field. Each screen explains the values in its own words. */
  helpTexts?: Partial<ProgressValues>;
};

/** "Avance real" and "Costo real": the two values of a progress update. */
export function ProgressFields({ values, onChange, errors, helpTexts = {} }: ProgressFieldsProps) {
  return (
    <>
      <NumberField
        label={PERCENT_COMPLETE_LABEL}
        value={values.percentComplete}
        onChangeText={(percentComplete) => onChange({ percentComplete })}
        error={errors.percentComplete}
        helpText={helpTexts.percentComplete}
        suffix={PERCENT_SYMBOL}
        maxValue={MAX_PERCENT_COMPLETE}
      />
      <NumberField
        label={ACTUAL_COST_LABEL}
        value={values.actualCost}
        onChangeText={(actualCost) => onChange({ actualCost })}
        error={errors.actualCost}
        helpText={helpTexts.actualCost}
        leadingText={CURRENCY_CODE}
      />
    </>
  );
}
