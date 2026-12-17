import type { Id } from './types';

export const PROJECTS_PATH = '/projects';

export function projectPath(projectId: Id): string {
  return `${PROJECTS_PATH}/${encodeURIComponent(projectId)}`;
}

export function plannedValueCurvePath(projectId: Id): string {
  return `${projectPath(projectId)}/planned-value-curve`;
}

export function activitiesPath(projectId: Id): string {
  return `${projectPath(projectId)}/activities`;
}

export function activityPath(projectId: Id, activityId: Id): string {
  return `${activitiesPath(projectId)}/${encodeURIComponent(activityId)}`;
}

export function progressUpdatesPath(projectId: Id, activityId: Id): string {
  return `${activityPath(projectId, activityId)}/progress-updates`;
}

export function progressUpdatePath(projectId: Id, activityId: Id, updateId: Id): string {
  return `${progressUpdatesPath(projectId, activityId)}/${encodeURIComponent(updateId)}`;
}
