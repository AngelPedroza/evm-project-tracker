import type { ProgressInput } from '@/shared/api/types';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { parseNumber } from '@/shared/forms/parseNumber';

import { MISSING_FIELD_MESSAGES } from './activityFieldMessages';

/** The texts of the "Avance real" and "Costo real" fields, as the user typed them. */
export type ProgressValues = {
  percentComplete: string;
  actualCost: string;
};

/** The body a form sends, or the message of each field that is missing or is not a number. */
export type FormReading<TInput> =
  | { input: TInput; errors: null }
  | { input: null; errors: FieldErrorMessages };

/** Reads the two progress fields. It does not check ranges: the API does. */
export function readProgressInput(values: ProgressValues): FormReading<ProgressInput> {
  const percentComplete = parseNumber(values.percentComplete);
  const actualCost = parseNumber(values.actualCost);
  if (percentComplete !== null && actualCost !== null) {
    return { input: { percentComplete, actualCost }, errors: null };
  }

  const errors: FieldErrorMessages = {};
  if (percentComplete === null) {
    errors.percentComplete = MISSING_FIELD_MESSAGES.percentComplete;
  }
  if (actualCost === null) {
    errors.actualCost = MISSING_FIELD_MESSAGES.actualCost;
  }
  return { input: null, errors };
}
