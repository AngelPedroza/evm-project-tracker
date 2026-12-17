import { useGlobalSearchParams, useLocalSearchParams } from 'expo-router';

import { ActivitiesScreen } from '@/features/activities';

export default function ActivitiesRoute() {
  const { projectId } = useGlobalSearchParams<{ projectId: string }>();
  const { activityId } = useLocalSearchParams<{ activityId?: string }>();

  return <ActivitiesScreen projectId={projectId} activityId={activityId} />;
}
