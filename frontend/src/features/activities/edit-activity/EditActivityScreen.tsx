import { useRouter } from 'expo-router';

import { PlaceholderScreen } from '../components/PlaceholderScreen';

const SCREEN_TITLE = 'Editar actividad';
const CANCEL_LABEL = 'Cancelar';

type EditActivityScreenProps = {
  projectId: string;
  activityId: string;
};

export function EditActivityScreen({ projectId, activityId }: EditActivityScreenProps) {
  const router = useRouter();

  return (
    <PlaceholderScreen
      title={SCREEN_TITLE}
      params={{ projectId, activityId }}
      links={[{ label: CANCEL_LABEL, onPress: () => router.back() }]}
    />
  );
}
