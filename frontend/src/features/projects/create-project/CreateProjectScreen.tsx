import { useRouter } from 'expo-router';

import { PlaceholderScreen } from '../components/PlaceholderScreen';

const SCREEN_TITLE = 'Nuevo proyecto';
const CANCEL_LABEL = 'Cancelar';
const CREATE_LABEL = 'Crear proyecto';
const CREATED_PROJECT_ID = 'sample-project';
const FIRST_ACTIVITY_FLAG = 'true';

export function CreateProjectScreen() {
  const router = useRouter();

  return (
    <PlaceholderScreen
      title={SCREEN_TITLE}
      links={[
        { label: CANCEL_LABEL, onPress: () => router.back() },
        {
          label: CREATE_LABEL,
          onPress: () =>
            router.replace({
              pathname: '/projects/[projectId]/new-activity',
              params: { projectId: CREATED_PROJECT_ID, first: FIRST_ACTIVITY_FLAG },
            }),
        },
      ]}
    />
  );
}
