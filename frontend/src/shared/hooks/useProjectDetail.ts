import { getProject } from '@/shared/api/projectsApi';
import type { Id, ProjectDetail } from '@/shared/api/types';
import type { ApiQuery } from './useApiQuery';
import { useApiQuery } from './useApiQuery';

export function useProjectDetail(
  projectId: Id,
  fetchProject: (projectId: Id) => Promise<ProjectDetail> = getProject,
): ApiQuery<ProjectDetail> {
  return useApiQuery(fetchProject, projectId);
}
