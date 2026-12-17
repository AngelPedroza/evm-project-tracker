import { useState } from 'react';

import type { ApiError } from '@/shared/api/ApiError';
import type { Activity, Id, ProjectDetail } from '@/shared/api/types';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';

/** What `ActivityFormFallback` needs to say why there is no activity to show. */
type ProjectLoad = {
  isProjectLoaded: boolean;
  loadError: ApiError | null;
  onRetry: () => void;
};

export type ProjectActivity = {
  /**
   * `null` while there is no activity to change: the project is loading or failed to load,
   * the activity is not in it, or the API answered 404 when saving it.
   */
  activity: Activity | null;
  projectLoad: ProjectLoad;
  reloadProject: () => void;
  /** The API answered 404: the activity was deleted, maybe from another device. */
  markActivityGone: () => void;
};

/** Reads the project and finds in it the activity a form changes. */
export function useProjectActivity(
  projectId: Id,
  activityId: Id,
  fetchProject?: (projectId: Id) => Promise<ProjectDetail>,
): ProjectActivity {
  const { data: project, error, reload } = useProjectDetail(projectId, fetchProject);
  const [isActivityGone, setIsActivityGone] = useState(false);
  const activity = project?.activities.find((candidate) => candidate.id === activityId);

  return {
    activity: activity === undefined || isActivityGone ? null : activity,
    projectLoad: { isProjectLoaded: project !== null, loadError: error, onRetry: reload },
    reloadProject: reload,
    markActivityGone: () => setIsActivityGone(true),
  };
}
