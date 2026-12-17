import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Keyboard } from 'react-native';

import * as activitiesApi from '@/shared/api/activitiesApi';
import type { ActivityInput, CreatedId, Id, ProjectDetail } from '@/shared/api/types';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { setNotice } from '@/shared/hooks/pendingNotice';
import { useApiMutation } from '@/shared/hooks/useApiMutation';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import type { ActivityFormValues } from '../components/ActivityForm';
import { ActivityForm } from '../components/ActivityForm';
import { FormLayout } from '../components/FormLayout';
import { hasChanges } from '../components/hasChanges';
import { ProjectLoadState } from '../components/ProjectLoadState';
import { ProjectNotFoundState } from '../components/ProjectNotFoundState';
import { showSaveFailure } from '../components/saveFailure';
import { TextButton } from '../components/TextButton';

import { FirstActivityIntro } from './FirstActivityIntro';
import { readActivityInput } from './readActivityInput';
import { SaveAndAddAnotherButton } from './SaveAndAddAnotherButton';
import { activityCountText } from './savedActivitiesText';

const SCREEN_TITLE = 'Nueva actividad';
const CREATE_LABEL = 'Crear';
const SKIP_LABEL = 'Omitir por ahora';
const PROJECT_CREATED_MESSAGE = 'Proyecto creado';
const ACTIVITY_CREATED_MESSAGE = 'Actividad creada';
const ACTIVITY_SAVED_MESSAGE = 'Actividad guardada';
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
   * The form then says so, offers "Guardar y agregar otra actividad" and "Omitir por ahora",
   * and opens the project when it ends.
   */
  first?: string;
  /** Reads the project for its dates. Tests pass a fake one; the app uses the API. */
  fetchProject?: (projectId: Id) => Promise<ProjectDetail>;
  createActivity?: (projectId: Id, input: ActivityInput) => Promise<CreatedId>;
};

type SavedActivity = {
  id: Id;
  name: string;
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
  const [savedActivityNames, setSavedActivityNames] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(
    isFirstActivity ? PROJECT_CREATED_MESSAGE : null,
  );
  const hideToast = useCallback(() => setToastMessage(null), []);

  const openProject = () =>
    router.replace({ pathname: '/projects/[projectId]', params: { projectId } });
  const leave = isFirstActivity ? openProject : () => router.back();

  function close() {
    if (hasChanges(EMPTY_VALUES, values)) {
      setIsDiscardDialogVisible(true);
    } else {
      leave();
    }
  }

  function showCreatedActivity(activityId: Id) {
    setNotice(ACTIVITY_CREATED_MESSAGE);
    if (isFirstActivity) {
      openProject();
      return;
    }
    router.dismissTo({
      pathname: '/projects/[projectId]/activities',
      params: { projectId, activityId },
    });
  }

  /** Sends the form. Returns the saved activity, or `null` when it was not saved. */
  async function saveActivity(): Promise<SavedActivity | null> {
    Keyboard.dismiss();
    const reading = readActivityInput(values);
    setErrors(reading.errors ?? {});
    if (reading.input === null || isSubmitting) {
      return null;
    }
    const result = await submit(projectId, reading.input);
    if (result.succeeded) {
      return { id: result.data.id, name: reading.input.name };
    }
    showSaveFailure(result.error, CREATE_FAILED_MESSAGE, {
      showFieldErrors: setErrors,
      showNotFound: () => setIsProjectGone(true),
      reloadProject: reload,
      showToast: setToastMessage,
    });
    return null;
  }

  async function create() {
    const saved = await saveActivity();
    if (saved !== null) {
      showCreatedActivity(saved.id);
    }
  }

  /** Saves this activity and stays, with the form blank for the next one. */
  async function saveAndAddAnother() {
    const saved = await saveActivity();
    if (saved === null) {
      return;
    }
    setSavedActivityNames((names) => [...names, saved.name]);
    setValues(EMPTY_VALUES);
    setToastMessage(ACTIVITY_SAVED_MESSAGE);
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

  const savedCount = savedActivityNames.length;
  const finishLabel = savedCount > 0 ? `Terminar con ${activityCountText(savedCount)}` : SKIP_LABEL;

  // Keyed by the activities saved: after "Guardar y agregar otra actividad" the form starts
  // over, scrolled to the top.
  return (
    <>
      <FormLayout
        key={savedCount}
        {...frame}
        action={{ label: CREATE_LABEL, onPress: create, isDisabled: isSubmitting }}
      >
        {isFirstActivity ? <FirstActivityIntro savedActivityNames={savedActivityNames} /> : null}
        <ActivityForm
          values={values}
          onChange={(change) => setValues((current) => ({ ...current, ...change }))}
          errors={errors}
          projectStartDate={project.startDate}
          projectEndDate={project.endDate}
        />
        {isFirstActivity ? (
          <>
            <SaveAndAddAnotherButton onPress={saveAndAddAnother} isDisabled={isSubmitting} />
            <TextButton label={finishLabel} onPress={openProject} />
          </>
        ) : null}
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
