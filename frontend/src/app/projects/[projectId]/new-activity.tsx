import { useLocalSearchParams } from 'expo-router';

import { CreateActivityScreen } from '@/features/activities';

export default function CreateActivityRoute() {
  const { projectId, first } = useLocalSearchParams<{ projectId: string; first?: string }>();

  return <CreateActivityScreen projectId={projectId} first={first} />;
}
