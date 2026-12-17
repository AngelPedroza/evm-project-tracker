import { getProject } from '@/shared/api/projectsApi';
import type { Id, ProjectDetail } from '@/shared/api/types';

import { useApiQuery } from './useApiQuery';
import type { ApiQuery } from './useApiQuery';

export function useProjectDetail(
  projectId: Id,
  fetchProject: (projectId: Id) => Promise<ProjectDetail> = getProject,
): ApiQuery<ProjectDetail> {
  return useApiQuery(fetchProject, projectId);
}
