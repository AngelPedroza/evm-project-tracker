import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Keyboard } from 'react-native';

import * as activitiesApi from '@/shared/api/activitiesApi';
import type { ActivityInput, CreatedId, Id, ProjectDetail } from '@/shared/api/types';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { useApiMutation } from '@/shared/hooks/useApiMutation';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';

import { ActivityForm } from '../components/ActivityForm';
import type { ActivityFormValues } from '../components/ActivityForm';
import { FormLayout } from '../components/FormLayout';
import { hasChanges } from '../components/hasChanges';
import { ProjectLoadState } from '../components/ProjectLoadState';
import { ProjectNotFoundState } from '../components/ProjectNotFoundState';
import { classifySaveError, failureToastMessage } from '../components/saveFailure';
import type { SaveFailure } from '../components/saveFailure';
import { TextButton } from '../components/TextButton';

import { FirstActivityIntro } from './FirstActivityIntro';
import { readActivityInput } from './readActivityInput';

const SCREEN_TITLE = 'Nueva actividad';
const CREATE_LABEL = 'Crear';
const SKIP_LABEL = 'Omitir por ahora';
const PROJECT_CREATED_MESSAGE = 'Proyecto creado';
const CREATE_FAILED_MESSAGE =
  'No se pudo crear la actividad. Tus datos siguen aquí: inténtalo de nuevo.';
const DISCARD_TITLE = '¿Descartar la actividad nueva?';
const DISCARD_MESSAGE = 'Se perderán los datos que escribiste.';
const FIRST_ACTIVITY_DISCARD_MESSAGE =
  'El proyecto ya está creado. Solo se pierden los datos de esta actividad.';
const KEEP_EDITING_LABEL = 'Seguir editando';
const DISCARD_LABEL = 'Descartar';
const LIST_ROUTE = '/';

const EMPTY_VALUES: ActivityFormValues = {
  name: '',
  bac: '',
  startDate: null,
  endDate: null,
  percentComplete: '',
  actualCost: '',
};

type CreateActivityScreenProps = {
  projectId: Id;
  /**
   * Present when the project was just created and this form is its second step.
   * The form then says so, offers "Omitir por ahora" and opens the project when it ends.
   */
  first?: string;
  /** Reads the project for its dates. Tests pass a fake one; the app uses the API. */
  fetchProject?: (projectId: Id) => Promise<ProjectDetail>;
  createActivity?: (projectId: Id, input: ActivityInput) => Promise<CreatedId>;
};

/** "Nueva actividad": the activity's baseline and its first progress update. */
export function CreateActivityScreen({
  projectId,
  first,
  fetchProject,
  createActivity = activitiesApi.createActivity,
}: CreateActivityScreenProps) {
  const router = useRouter();
  const isFirstActivity = first !== undefined;
  const { data: project, error: loadError, reload } = useProjectDetail(projectId, fetchProject);
  const { submit, isSubmitting } = useApiMutation(createActivity);
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrorMessages>({});
  const [isProjectGone, setIsProjectGone] = useState(false);
  const [isDiscardDialogVisible, setIsDiscardDialogVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(
    isFirstActivity ? PROJECT_CREATED_MESSAGE : null,
  );
  const hideToast = useCallback(() => setToastMessage(null), []);

  const openProject = () => router.replace({ pathname: '/projects/[projectId]', params: { projectId } });
  const leave = isFirstActivity ? openProject : () => router.back();

  function close() {
    if (hasChanges(EMPTY_VALUES, values)) {
      setIsDiscardDialogVisible(true);
    } else {
      leave();
    }
  }

  function showCreatedActivity(activityId: Id) {
    if (isFirstActivity) {
      openProject();
      return;
    }
    router.dismissTo({
      pathname: '/projects/[projectId]/activities',
      params: { projectId, activityId },
    });
  }

  function showFailure(failure: SaveFailure) {
    if (failure.kind === 'invalidFields') {
      setErrors(failure.messages);
      return;
    }
    if (failure.kind === 'notFound') {
      setIsProjectGone(true);
      return;
    }
    if (failure.kind === 'projectChanged') {
      reload();
    }
    setToastMessage(failureToastMessage(failure.kind, CREATE_FAILED_MESSAGE));
  }

  async function create() {
    Keyboard.dismiss();
    const reading = readActivityInput(values);
    setErrors(reading.errors ?? {});
    if (reading.input === null || isSubmitting) {
      return;
    }
    const result = await submit(projectId, reading.input);
    if (result.succeeded) {
      showCreatedActivity(result.data.id);
    } else {
      showFailure(classifySaveError(result.error));
    }
  }

  const frame = { title: SCREEN_TITLE, onClose: close, toastMessage, onToastDismiss: hideToast };
  const backToList = () => router.dismissTo(LIST_ROUTE);

  if (isProjectGone) {
    return (
      <FormLayout {...frame}>
        <ProjectNotFoundState onBackToList={backToList} />
      </FormLayout>
    );
  }

  if (project === null) {
    return (
      <FormLayout {...frame}>
        <ProjectLoadState error={loadError} onRetry={reload} onBackToList={backToList} />
      </FormLayout>
    );
  }

  return (
    <>
      <FormLayout
        {...frame}
        action={{ label: CREATE_LABEL, onPress: create, isDisabled: isSubmitting }}
      >
        {isFirstActivity ? <FirstActivityIntro /> : null}
        <ActivityForm
          values={values}
          onChange={(change) => setValues((current) => ({ ...current, ...change }))}
          errors={errors}
          projectStartDate={project.startDate}
          projectEndDate={project.endDate}
        />
        {isFirstActivity ? <TextButton label={SKIP_LABEL} onPress={openProject} /> : null}
      </FormLayout>
      <ConfirmDialog
        visible={isDiscardDialogVisible}
        title={DISCARD_TITLE}
        message={isFirstActivity ? FIRST_ACTIVITY_DISCARD_MESSAGE : DISCARD_MESSAGE}
        cancelLabel={KEEP_EDITING_LABEL}
        confirmLabel={DISCARD_LABEL}
        onCancel={() => setIsDiscardDialogVisible(false)}
        onConfirm={leave}
      />
    </>
  );
}
