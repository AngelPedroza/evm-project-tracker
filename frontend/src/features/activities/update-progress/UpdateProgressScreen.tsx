import { useState } from 'react';

import * as activitiesApi from '@/shared/api/activitiesApi';
import type { CreatedId, Id, ProgressInput, ProjectDetail } from '@/shared/api/types';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';

import { ActivityFormFallback } from '../components/ActivityFormFallback';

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
  const { data: project, error, reload } = useProjectDetail(projectId, fetchProject);
  const [isActivityGone, setIsActivityGone] = useState(false);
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

  return (
    <UpdateProgressForm
      title={SCREEN_TITLE}
      projectId={projectId}
      activity={activity}
      addProgressUpdate={addProgressUpdate}
      onActivityGone={() => setIsActivityGone(true)}
      onReloadProject={reload}
    />
  );
}
