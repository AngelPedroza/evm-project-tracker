import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

import type { CreatedId, ProjectInput } from '@/shared/api/types';
import { fieldErrorsByName } from '@/shared/forms/fieldErrors';
import { useApiMutation } from '@/shared/hooks/useApiMutation';

import { hasFieldErrors } from '../components/apiErrorKinds';
import { readProjectForm } from '../components/projectFormValues';
import type { ProjectFormState } from '../components/useProjectForm';

const CREATE_FAILED_MESSAGE =
  'No se pudo crear el proyecto. Tus datos siguen aquí: inténtalo de nuevo.';
const FIRST_ACTIVITY_ROUTE = '/projects/[projectId]/new-activity';
/** Tells the activity form that it is step 2 of creating this project. */
const FIRST_ACTIVITY_FLAG = 'true';

/**
 * Sends the form of "Nuevo proyecto". A created project opens its first activity; a field
 * the API rejects shows its message under it; any other failure is shown in a toast.
 */
export function useCreateProject(
  form: ProjectFormState,
  saveProject: (input: ProjectInput) => Promise<CreatedId>,
) {
  const router = useRouter();
  const creation = useApiMutation(saveProject);
  const [failureMessage, setFailureMessage] = useState<string | null>(null);
  const hideFailure = useCallback(() => setFailureMessage(null), []);

  async function create() {
    const reading = readProjectForm(form.values);
    if (!reading.isComplete) {
      form.setErrors(reading.errors);
      return;
    }
    const result = await creation.submit(reading.input);
    if (result.succeeded) {
      router.replace({
        pathname: FIRST_ACTIVITY_ROUTE,
        params: { projectId: result.data.id, first: FIRST_ACTIVITY_FLAG },
      });
      return;
    }
    if (hasFieldErrors(result.error)) {
      form.setErrors(fieldErrorsByName(result.error.errors));
      return;
    }
    setFailureMessage(CREATE_FAILED_MESSAGE);
  }

  return { create, isCreating: creation.isSubmitting, failureMessage, hideFailure };
}
