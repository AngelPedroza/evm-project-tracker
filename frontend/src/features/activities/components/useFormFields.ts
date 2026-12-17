import { useState } from 'react';

import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';

import { hasChanges } from './hasChanges';

export type FormFields<TValues extends object> = {
  /** The values the form opened with. They do not change while the form is open. */
  initialValues: TValues;
  values: TValues;
  change: (edit: Partial<TValues>) => void;
  /** Puts back the values the form opened with, for example to start another activity. */
  resetValues: () => void;
  /** The message under each field. */
  errors: FieldErrorMessages;
  setErrors: (errors: FieldErrorMessages) => void;
  isChanged: boolean;
};

/** What the user typed in a form and the message under each field. */
export function useFormFields<TValues extends object>(openingValues: TValues): FormFields<TValues> {
  const [initialValues] = useState(openingValues);
  const [values, setValues] = useState(openingValues);
  const [errors, setErrors] = useState<FieldErrorMessages>({});

  function change(edit: Partial<TValues>) {
    setValues((current) => ({ ...current, ...edit }));
  }

  return {
    initialValues,
    values,
    change,
    resetValues: () => setValues(initialValues),
    errors,
    setErrors,
    isChanged: hasChanges(initialValues, values),
  };
}
