import { useLocalSearchParams } from 'expo-router';

import { EditActivityScreen } from '@/features/activities';

export default function EditActivityRoute() {
  const { projectId, activityId } = useLocalSearchParams<{
    projectId: string;
    activityId: string;
  }>();

  return <EditActivityScreen projectId={projectId} activityId={activityId} />;
}
