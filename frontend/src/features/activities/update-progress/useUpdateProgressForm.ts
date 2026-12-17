import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Keyboard } from 'react-native';

import type { Activity, CreatedId, Id, ProgressInput } from '@/shared/api/types';
import { setNotice } from '@/shared/hooks/pendingNotice';
import { useApiMutation } from '@/shared/hooks/useApiMutation';

import { progressFieldValues } from '../components/progressFieldValues';
import type { ProgressValues } from '../components/readProgressInput';
import { readProgressInput } from '../components/readProgressInput';
import { showSaveFailure } from '../components/saveFailure';
import type { DiscardGuard } from '../components/useDiscardGuard';
import { useDiscardGuard } from '../components/useDiscardGuard';
import type { FormFields } from '../components/useFormFields';
import { useFormFields } from '../components/useFormFields';

const SAVE_FAILED_MESSAGE = 'No se pudo guardar la actualización. Inténtalo de nuevo.';
const PROGRESS_UPDATED_MESSAGE = 'Avance actualizado';

export type UpdateProgressFormOptions = {
  projectId: Id;
  activity: Activity;
  addProgressUpdate: (projectId: Id, activityId: Id, input: ProgressInput) => Promise<CreatedId>;
  /** The API answered 404: the activity was deleted, maybe from another device. */
  onActivityGone: () => void;
  onReloadProject: () => void;
};

type UpdateProgressFormState = {
  fields: FormFields<ProgressValues>;
  discard: DiscardGuard;
  save: () => Promise<void>;
  isSubmitting: boolean;
  toastMessage: string | null;
  hideToast: () => void;
};

/**
 * The fields of "Actualizar avance", filled with the current values. Saving adds a new
 * progress update: it never rewrites the previous one.
 */
export function useUpdateProgressForm({
  projectId,
  activity,
  addProgressUpdate,
  onActivityGone,
  onReloadProject,
}: UpdateProgressFormOptions): UpdateProgressFormState {
  const router = useRouter();
  const { submit, isSubmitting } = useApiMutation(addProgressUpdate);
  const fields = useFormFields(progressFieldValues(activity));
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const hideToast = useCallback(() => setToastMessage(null), []);
  const goBack = () => router.back();
  const discard = useDiscardGuard(fields.isChanged, goBack);

  async function save() {
    Keyboard.dismiss();
    const reading = readProgressInput(fields.values);
    fields.setErrors(reading.errors ?? {});
    if (reading.input === null || isSubmitting) {
      return;
    }
    const result = await submit(projectId, activity.id, reading.input);
    if (result.succeeded) {
      setNotice(PROGRESS_UPDATED_MESSAGE);
      goBack();
      return;
    }
    showSaveFailure(result.error, SAVE_FAILED_MESSAGE, {
      showFieldErrors: fields.setErrors,
      showNotFound: onActivityGone,
      reloadProject: onReloadProject,
      showToast: setToastMessage,
    });
  }

  return { fields, discard, save, isSubmitting, toastMessage, hideToast };
}
