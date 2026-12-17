import { useState } from 'react';

import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import type { ProjectFormValues } from './projectFormValues';
import { haveSameProjectValues } from './projectFormValues';

/** Receives the name of a field and its new value. */
export type ProjectFormChange = <TField extends keyof ProjectFormValues>(
  field: TField,
  value: ProjectFormValues[TField],
) => void;

/**
 * The values and messages of the project form. Changing a field clears its message.
 * `hasChanges` tells whether the values differ from the ones the form started with.
 */
export function useProjectForm(initialValues: ProjectFormValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrorMessages>({});

  const change: ProjectFormChange = (field, value) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  return {
    values,
    errors,
    setErrors,
    change,
    hasChanges: !haveSameProjectValues(values, initialValues),
  };
}

/** What `useProjectForm` returns. The hooks that send the form receive it. */
export type ProjectFormState = ReturnType<typeof useProjectForm>;
