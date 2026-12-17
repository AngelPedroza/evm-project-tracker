import { useLocalSearchParams } from 'expo-router';

import { EditProjectScreen } from '@/features/projects';

export default function EditProjectRoute() {
  const { projectId } = useLocalSearchParams<{ projectId: string }>();

  return <EditProjectScreen projectId={projectId} />;
}
