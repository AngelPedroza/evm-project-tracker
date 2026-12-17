import * as activitiesApi from '@/shared/api/activitiesApi';
import type { CreatedId, Id, ProgressInput, ProjectDetail } from '@/shared/api/types';

import { ActivityFormFallback } from '../components/ActivityFormFallback';
import { useProjectActivity } from '../components/useProjectActivity';

import { UpdateProgressForm } from './UpdateProgressForm';

const SCREEN_TITLE = 'Actualizar avance';

type UpdateProgressScreenProps = {
  projectId: Id;
  activityId: Id;
  /** Reads the project. Tests pass a fake one; the app uses the API. */
  fetchProject?: (projectId: Id) => Promise<ProjectDetail>;
  addProgressUpdate?: (projectId: Id, activityId: Id, input: ProgressInput) => Promise<CreatedId>;
};

/** "Actualizar avance": records a new progress update of the activity, dated today. */
export function UpdateProgressScreen({
  projectId,
  activityId,
  fetchProject,
  addProgressUpdate = activitiesApi.addProgressUpdate,
}: UpdateProgressScreenProps) {
  const { activity, projectLoad, reloadProject, markActivityGone } = useProjectActivity(
    projectId,
    activityId,
    fetchProject,
  );

  if (activity === null) {
    return <ActivityFormFallback title={SCREEN_TITLE} projectId={projectId} {...projectLoad} />;
  }

  return (
    <UpdateProgressForm
      title={SCREEN_TITLE}
      projectId={projectId}
      activity={activity}
      addProgressUpdate={addProgressUpdate}
      onActivityGone={markActivityGone}
      onReloadProject={reloadProject}
    />
  );
}
