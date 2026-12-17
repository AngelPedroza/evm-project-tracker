import { activitiesPath, activityPath, progressUpdatePath, progressUpdatesPath } from './apiPaths';
import { httpClient } from './httpClient';
import { callOrSample, sampleCreatedId } from './sampleData';
import type { ActivityInput, ActivityRenameInput, CreatedId, Id, ProgressInput } from './types';

export function createActivity(projectId: Id, input: ActivityInput): Promise<CreatedId> {
  return callOrSample(
    () => httpClient.post<CreatedId>(activitiesPath(projectId), input),
    sampleCreatedId,
  );
}

export function renameActivity(
  projectId: Id,
  activityId: Id,
  input: ActivityRenameInput,
): Promise<void> {
  return callOrSample(
    () => httpClient.patch(activityPath(projectId, activityId), input),
    undefined,
  );
}

export function deleteActivity(projectId: Id, activityId: Id): Promise<void> {
  return callOrSample(() => httpClient.delete(activityPath(projectId, activityId)), undefined);
}

export function addProgressUpdate(
  projectId: Id,
  activityId: Id,
  input: ProgressInput,
): Promise<CreatedId> {
  return callOrSample(
    () => httpClient.post<CreatedId>(progressUpdatesPath(projectId, activityId), input),
    sampleCreatedId,
  );
}

export function correctProgressUpdate(
  projectId: Id,
  activityId: Id,
  updateId: Id,
  input: ProgressInput,
): Promise<void> {
  return callOrSample(
    () => httpClient.put(progressUpdatePath(projectId, activityId, updateId), input),
    undefined,
  );
}
