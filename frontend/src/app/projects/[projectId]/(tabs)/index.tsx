import { useGlobalSearchParams } from 'expo-router';

import { ProjectSummaryScreen } from '@/features/project-summary';

export default function ProjectSummaryRoute() {
  const { projectId } = useGlobalSearchParams<{ projectId: string }>();

  return <ProjectSummaryScreen projectId={projectId} />;
}
