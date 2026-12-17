import { useRouter } from 'expo-router';

import { PlaceholderScreen } from '../components/PlaceholderScreen';

const SCREEN_TITLE = 'Actualizar avance';
const CANCEL_LABEL = 'Cancelar';

type UpdateProgressScreenProps = {
  projectId: string;
  activityId: string;
};

export function UpdateProgressScreen({ projectId, activityId }: UpdateProgressScreenProps) {
  const router = useRouter();

  return (
    <PlaceholderScreen
      title={SCREEN_TITLE}
      params={{ projectId, activityId }}
      links={[{ label: CANCEL_LABEL, onPress: () => router.back() }]}
    />
  );
}
