import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

import type { ApiError } from '@/shared/api/ApiError';
import type { Id, ProjectInput } from '@/shared/api/types';
import { fieldErrorsByName } from '@/shared/forms/fieldErrors';
import { setNotice } from '@/shared/hooks/pendingNotice';
import { useApiMutation } from '@/shared/hooks/useApiMutation';

import { hasFieldErrors, isConflict, isNotFound } from '../components/apiErrorKinds';
import { readProjectForm } from '../components/projectFormValues';
import type { ProjectFormState } from '../components/useProjectForm';

const SAVE_FAILED_MESSAGE = 'No se pudo guardar el proyecto. Inténtalo de nuevo.';
const CHANGES_SAVED_MESSAGE = 'Cambios guardados';

type SaveProjectChangesOptions = {
  form: ProjectFormState;
  projectId: Id;
  saveProject: (projectId: Id, input: ProjectInput) => Promise<void>;
  /** Another write changed the project first, so the changes were not saved. */
  onConflict: () => void;
  /** The project no longer exists. */
  onNotFound: () => void;
};

/**
 * Sends the changes of "Editar proyecto" and goes back to the project with a notice. Without
 * changes it only goes back. A field the API rejects shows its message under it; any other
 * failure goes to `onConflict`, to `onNotFound` or to a toast.
 */
export function useSaveProjectChanges({
  form,
  projectId,
  saveProject,
  onConflict,
  onNotFound,
}: SaveProjectChangesOptions) {
  const router = useRouter();
  const saving = useApiMutation(saveProject);
  const [failureMessage, setFailureMessage] = useState<string | null>(null);
  const hideFailure = useCallback(() => setFailureMessage(null), []);

  async function save() {
    if (!form.hasChanges) {
      router.back();
      return;
    }
    const reading = readProjectForm(form.values);
    if (!reading.isComplete) {
      form.setErrors(reading.errors);
      return;
    }
    const result = await saving.submit(projectId, reading.input);
    if (result.succeeded) {
      setNotice(CHANGES_SAVED_MESSAGE);
      router.back();
      return;
    }
    showSaveError(result.error);
  }

  function showSaveError(error: ApiError) {
    if (hasFieldErrors(error)) {
      form.setErrors(fieldErrorsByName(error.errors));
    } else if (isConflict(error)) {
      onConflict();
    } else if (isNotFound(error)) {
      onNotFound();
    } else {
      setFailureMessage(SAVE_FAILED_MESSAGE);
    }
  }

  return { save, isSaving: saving.isSubmitting, failureMessage, hideFailure };
}
