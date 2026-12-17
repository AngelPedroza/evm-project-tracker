import type { ActivityInput } from '@/shared/api/types';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { parseNumber } from '@/shared/forms/parseNumber';

import type { ActivityFormValues } from '../components/ActivityForm';
import { MISSING_FIELD_MESSAGES } from '../components/activityFieldMessages';
import type { FormReading } from '../components/readProgressInput';
import { readProgressInput } from '../components/readProgressInput';

const NO_TEXT = '';

type ReadFields = {
  name: string;
  bac: number | null;
  startDate: string | null;
  endDate: string | null;
};

function missingFieldMessages({ name, bac, startDate, endDate }: ReadFields): FieldErrorMessages {
  const messages: FieldErrorMessages = {};
  if (name === NO_TEXT) {
    messages.name = MISSING_FIELD_MESSAGES.name;
  }
  if (bac === null) {
    messages.bac = MISSING_FIELD_MESSAGES.bac;
  }
  if (startDate === null) {
    messages.startDate = MISSING_FIELD_MESSAGES.dates;
  }
  if (endDate === null) {
    messages.endDate = MISSING_FIELD_MESSAGES.dates;
  }
  return messages;
}

/**
 * Turns the form into the body of `createActivity`: the name without outer spaces,
 * the numbers parsed and the dates as `YYYY-MM-DD`. Only checks that nothing is missing.
 */
export function readActivityInput(values: ActivityFormValues): FormReading<ActivityInput> {
  const progress = readProgressInput(values);
  const name = values.name.trim();
  const bac = parseNumber(values.bac);
  const { startDate, endDate } = values;

  if (
    progress.input !== null &&
    name !== NO_TEXT &&
    bac !== null &&
    startDate !== null &&
    endDate !== null
  ) {
    return { input: { name, bac, startDate, endDate, ...progress.input }, errors: null };
  }

  return {
    input: null,
    errors: { ...progress.errors, ...missingFieldMessages({ name, bac, startDate, endDate }) },
  };
}
