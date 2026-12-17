import { getPlannedValueCurve } from '@/shared/api/projectsApi';
import type { Id, PlannedValueCurve } from '@/shared/api/types';
import type { ApiQuery } from '@/shared/hooks/useApiQuery';
import { useApiQuery } from '@/shared/hooks/useApiQuery';

/** Reads the project's planned value curve: one point per day, from its start to its end. */
export function usePlannedValueCurve(
  projectId: Id,
  fetchCurve: (projectId: Id) => Promise<PlannedValueCurve> = getPlannedValueCurve,
): ApiQuery<PlannedValueCurve> {
  return useApiQuery(fetchCurve, projectId);
}
