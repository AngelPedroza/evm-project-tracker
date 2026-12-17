import { useRouter } from 'expo-router';

import { PlaceholderScreen } from '../components/PlaceholderScreen';

const SCREEN_TITLE = 'Nueva actividad';
const CANCEL_LABEL = 'Cancelar';
const CREATE_LABEL = 'Crear';
const CREATED_ACTIVITY_ID = 'new-activity';

type CreateActivityScreenProps = {
  projectId: string;
  first?: string;
};

export function CreateActivityScreen({ projectId, first }: CreateActivityScreenProps) {
  const router = useRouter();

  return (
    <PlaceholderScreen
      title={SCREEN_TITLE}
      params={{ projectId, first }}
      links={[
        { label: CANCEL_LABEL, onPress: () => router.back() },
        {
          label: CREATE_LABEL,
          onPress: () =>
            router.dismissTo({
              pathname: '/projects/[projectId]/activities',
              params: { projectId, activityId: CREATED_ACTIVITY_ID },
            }),
        },
      ]}
    />
  );
}
