import type { Activity, ProgressInput } from '@/shared/api/types';

import { MISSING_FIELD_MESSAGES } from '../components/activityFieldMessages';
import type { FormReading, ProgressValues } from '../components/readProgressInput';
import { readProgressInput } from '../components/readProgressInput';

const NO_TEXT = '';

/** The name and the last progress update, as the user typed them. */
export type EditValues = ProgressValues & {
  name: string;
};

export type EditInput = {
  name: string;
  progress: ProgressInput;
};

/** Which writes a save needs: only what differs from the activity is sent. */
export type EditChanges = {
  isNameChanged: boolean;
  isProgressChanged: boolean;
};

/** Reads the form. Only checks that nothing is missing and that the numbers parse. */
export function readEditInput(values: EditValues): FormReading<EditInput> {
  const progress = readProgressInput(values);
  const name = values.name.trim();
  if (progress.input !== null && name !== NO_TEXT) {
    return { input: { name, progress: progress.input }, errors: null };
  }

  const errors = { ...progress.errors };
  if (name === NO_TEXT) {
    errors.name = MISSING_FIELD_MESSAGES.name;
  }
  return { input: null, errors };
}

export function editChanges(activity: Activity, { name, progress }: EditInput): EditChanges {
  return {
    isNameChanged: name !== activity.name,
    isProgressChanged:
      progress.percentComplete !== activity.percentComplete ||
      progress.actualCost !== activity.actualCost,
  };
}
