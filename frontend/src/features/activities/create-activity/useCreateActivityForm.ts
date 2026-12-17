import { useCallback, useState } from 'react';
import { Keyboard } from 'react-native';

import type { ActivityInput, CreatedId, Id } from '@/shared/api/types';
import { useApiMutation } from '@/shared/hooks/useApiMutation';

import type { ActivityFormValues } from '../components/ActivityForm';
import { showSaveFailure } from '../components/saveFailure';
import type { FormFields } from '../components/useFormFields';
import { useFormFields } from '../components/useFormFields';

import { readActivityInput } from './readActivityInput';

const PROJECT_CREATED_MESSAGE = 'Proyecto creado';
const CREATE_FAILED_MESSAGE =
  'No se pudo crear la actividad. Tus datos siguen aquí: inténtalo de nuevo.';

const EMPTY_VALUES: ActivityFormValues = {
  name: '',
  bac: '',
  startDate: null,
  endDate: null,
  percentComplete: '',
  actualCost: '',
};

type CreateActivityFormOptions = {
  projectId: Id;
  /** The second step of creating a project: the form opens saying the project was created. */
  isFirstActivity: boolean;
  createActivity: (projectId: Id, input: ActivityInput) => Promise<CreatedId>;
  reloadProject: () => void;
};

/** An activity the API accepted. */
type SavedActivity = {
  id: Id;
  name: string;
};

export type CreateActivityFormState = {
  fields: FormFields<ActivityFormValues>;
  /** Sends the form. Resolves with the saved activity, or `null` when it was not saved. */
  saveActivity: () => Promise<SavedActivity | null>;
  isSubmitting: boolean;
  /** The API answered 404 when saving: the project no longer exists. */
  isProjectGone: boolean;
  toastMessage: string | null;
  showToast: (message: string) => void;
  hideToast: () => void;
};

/** The fields of a new activity and its save. A failed save keeps what the user typed. */
export function useCreateActivityForm({
  projectId,
  isFirstActivity,
  createActivity,
  reloadProject,
}: CreateActivityFormOptions): CreateActivityFormState {
  const { submit, isSubmitting } = useApiMutation(createActivity);
  const fields = useFormFields(EMPTY_VALUES);
  const [isProjectGone, setIsProjectGone] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(
    isFirstActivity ? PROJECT_CREATED_MESSAGE : null,
  );
  const hideToast = useCallback(() => setToastMessage(null), []);

  async function saveActivity(): Promise<SavedActivity | null> {
    Keyboard.dismiss();
    const reading = readActivityInput(fields.values);
    fields.setErrors(reading.errors ?? {});
    if (reading.input === null || isSubmitting) {
      return null;
    }
    const result = await submit(projectId, reading.input);
    if (result.succeeded) {
      return { id: result.data.id, name: reading.input.name };
    }
    showSaveFailure(result.error, CREATE_FAILED_MESSAGE, {
      showFieldErrors: fields.setErrors,
      showNotFound: () => setIsProjectGone(true),
      reloadProject,
      showToast: setToastMessage,
    });
    return null;
  }

  return {
    fields,
    saveActivity,
    isSubmitting,
    isProjectGone,
    toastMessage,
    showToast: setToastMessage,
    hideToast,
  };
}
