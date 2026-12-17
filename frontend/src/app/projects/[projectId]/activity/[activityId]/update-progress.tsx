import { useLocalSearchParams } from 'expo-router';

import { UpdateProgressScreen } from '@/features/activities';

export default function UpdateProgressRoute() {
  const { projectId, activityId } = useLocalSearchParams<{
    projectId: string;
    activityId: string;
  }>();

  return <UpdateProgressScreen projectId={projectId} activityId={activityId} />;
}
