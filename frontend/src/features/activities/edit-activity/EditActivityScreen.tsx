import * as activitiesApi from '@/shared/api/activitiesApi';
import type { ActivityRenameInput, Id, ProgressInput, ProjectDetail } from '@/shared/api/types';
import { useToastMessage } from '@/shared/hooks/useToastMessage';
import { Toast } from '@/shared/ui/Toast';

import { ActivityFormFallback } from '../components/ActivityFormFallback';
import { useProjectActivity } from '../components/useProjectActivity';

import { EditActivityForm } from './EditActivityForm';

const SCREEN_TITLE = 'Editar actividad';

type EditActivityScreenProps = {
  projectId: Id;
  activityId: Id;
  /** Reads the project. Tests pass a fake one and fake writes; the app uses the API. */
  fetchProject?: (projectId: Id) => Promise<ProjectDetail>;
  renameActivity?: (projectId: Id, activityId: Id, input: ActivityRenameInput) => Promise<void>;
  correctProgressUpdate?: (
    projectId: Id,
    activityId: Id,
    updateId: Id,
    input: ProgressInput,
  ) => Promise<void>;
  deleteActivity?: (projectId: Id, activityId: Id) => Promise<void>;
};

/** "Editar actividad": renames it, corrects its last progress update or deletes it. */
export function EditActivityScreen({
  projectId,
  activityId,
  fetchProject,
  renameActivity = activitiesApi.renameActivity,
  correctProgressUpdate = activitiesApi.correctProgressUpdate,
  deleteActivity = activitiesApi.deleteActivity,
}: EditActivityScreenProps) {
  const { activity, projectLoad, reloadProject, markActivityGone } = useProjectActivity(
    projectId,
    activityId,
    fetchProject,
  );
  const { message: toastMessage, show: showToast, hide: hideToast } = useToastMessage();

  if (activity === null) {
    return <ActivityFormFallback title={SCREEN_TITLE} projectId={projectId} {...projectLoad} />;
  }

  // The form is keyed by the last progress update: when a reload brings a newer one, the
  // form starts over with it. The toast lives here so it stays when that happens.
  return (
    <>
      <EditActivityForm
        key={activity.lastProgressUpdateId}
        title={SCREEN_TITLE}
        projectId={projectId}
        activity={activity}
        renameActivity={renameActivity}
        correctProgressUpdate={correctProgressUpdate}
        deleteActivity={deleteActivity}
        onActivityGone={markActivityGone}
        onReloadProject={reloadProject}
        onShowToast={showToast}
      />
      {toastMessage ? <Toast message={toastMessage} onDismiss={hideToast} /> : null}
    </>
  );
}
