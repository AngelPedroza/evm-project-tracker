import { PROJECTS_PATH, plannedValueCurvePath, projectPath } from './apiPaths';
import { httpClient } from './httpClient';
import {
  callOrSample,
  sampleCreatedId,
  samplePlannedValueCurve,
  sampleProjectDetail,
  sampleProjectSummaries,
} from './sampleData';
import type {
  CreatedId,
  Id,
  PlannedValueCurve,
  ProjectDetail,
  ProjectInput,
  ProjectSummary,
} from './types';

export function listProjects(): Promise<ProjectSummary[]> {
  return callOrSample(
    () => httpClient.get<ProjectSummary[]>(PROJECTS_PATH),
    sampleProjectSummaries,
  );
}

export function createProject(input: ProjectInput): Promise<CreatedId> {
  return callOrSample(() => httpClient.post<CreatedId>(PROJECTS_PATH, input), sampleCreatedId);
}

export function getProject(projectId: Id): Promise<ProjectDetail> {
  return callOrSample(
    () => httpClient.get<ProjectDetail>(projectPath(projectId)),
    sampleProjectDetail,
  );
}

export function updateProject(projectId: Id, input: ProjectInput): Promise<void> {
  return callOrSample(() => httpClient.put(projectPath(projectId), input), undefined);
}

export function deleteProject(projectId: Id): Promise<void> {
  return callOrSample(() => httpClient.delete(projectPath(projectId)), undefined);
}

export function getPlannedValueCurve(projectId: Id): Promise<PlannedValueCurve> {
  return callOrSample(
    () => httpClient.get<PlannedValueCurve>(plannedValueCurvePath(projectId)),
    samplePlannedValueCurve,
  );
}
