import * as activitiesApi from '@/shared/api/activitiesApi';
import type { ActivityInput, CreatedId, Id, ProjectDetail } from '@/shared/api/types';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';

import { ActivityForm } from '../components/ActivityForm';
import { DiscardChangesDialog } from '../components/DiscardChangesDialog';
import { FormLayout } from '../components/FormLayout';

import { FirstActivityActions } from './FirstActivityActions';
import { FirstActivityIntro } from './FirstActivityIntro';
import { NewActivityLoadState } from './NewActivityLoadState';
import { useCreateActivityActions } from './useCreateActivityActions';
import { useCreateActivityForm } from './useCreateActivityForm';

const SCREEN_TITLE = 'Nueva actividad';
const CREATE_LABEL = 'Crear';
const DISCARD_TITLE = '¿Descartar la actividad nueva?';
const DISCARD_MESSAGE = 'Se perderán los datos que escribiste.';
const FIRST_ACTIVITY_DISCARD_MESSAGE =
  'El proyecto ya está creado. Solo se pierden los datos de esta actividad.';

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

/** "Nueva actividad": the activity's baseline and its first progress update. */
export function CreateActivityScreen({
  projectId,
  first,
  fetchProject,
  createActivity = activitiesApi.createActivity,
}: CreateActivityScreenProps) {
  const isFirstActivity = first !== undefined;
  const { data: project, error, reload: reloadProject } = useProjectDetail(projectId, fetchProject);
  const form = useCreateActivityForm({ projectId, isFirstActivity, createActivity, reloadProject });
  const { savedActivityNames, discard, create, saveAndAddAnother, finish } =
    useCreateActivityActions({ projectId, isFirstActivity, form });
  const { fields, isSubmitting, isProjectGone, toastMessage, hideToast: onToastDismiss } = form;
  const frame = { title: SCREEN_TITLE, onClose: discard.close, toastMessage, onToastDismiss };

  if (isProjectGone || project === null) {
    return (
      <FormLayout {...frame}>
        <NewActivityLoadState isProjectGone={isProjectGone} error={error} onRetry={reloadProject} />
      </FormLayout>
    );
  }

  const savedCount = savedActivityNames.length;
  const createAction = { label: CREATE_LABEL, onPress: create, isDisabled: isSubmitting };
  const discardMessage = isFirstActivity ? FIRST_ACTIVITY_DISCARD_MESSAGE : DISCARD_MESSAGE;

  // Keyed by the activities saved: after "Guardar y agregar otra actividad" the form starts
  // over, scrolled to the top.
  return (
    <>
      <FormLayout key={savedCount} {...frame} action={createAction}>
        {isFirstActivity ? <FirstActivityIntro savedActivityNames={savedActivityNames} /> : null}
        <ActivityForm
          values={fields.values}
          onChange={fields.change}
          errors={fields.errors}
          projectStartDate={project.startDate}
          projectEndDate={project.endDate}
        />
        {isFirstActivity ? (
          <FirstActivityActions
            savedCount={savedCount}
            onSaveAndAddAnother={saveAndAddAnother}
            isSaving={isSubmitting}
            onFinish={finish}
          />
        ) : null}
      </FormLayout>
      <DiscardChangesDialog guard={discard} title={DISCARD_TITLE} message={discardMessage} />
    </>
  );
}
