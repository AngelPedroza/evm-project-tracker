import { useCallback, useState } from 'react';

import * as activitiesApi from '@/shared/api/activitiesApi';
import type { ActivityRenameInput, Id, ProgressInput, ProjectDetail } from '@/shared/api/types';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';
import { Toast } from '@/shared/ui/Toast';

import { ActivityFormFallback } from '../components/ActivityFormFallback';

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
  const { data: project, error, reload } = useProjectDetail(projectId, fetchProject);
  const [isActivityGone, setIsActivityGone] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const hideToast = useCallback(() => setToastMessage(null), []);
  const activity = project?.activities.find((candidate) => candidate.id === activityId);

  if (project === null || activity === undefined || isActivityGone) {
    return (
      <ActivityFormFallback
        title={SCREEN_TITLE}
        projectId={projectId}
        isProjectLoaded={project !== null}
        loadError={error}
        onRetry={reload}
      />
    );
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
        onActivityGone={() => setIsActivityGone(true)}
        onReloadProject={reload}
        onShowToast={setToastMessage}
      />
      {toastMessage ? <Toast message={toastMessage} onDismiss={hideToast} /> : null}
    </>
  );
}
