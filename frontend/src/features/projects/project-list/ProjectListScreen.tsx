import { useRouter } from 'expo-router';

import { PlaceholderScreen } from '../components/PlaceholderScreen';

const SCREEN_TITLE = 'Proyectos';
const NEW_PROJECT_LABEL = 'Nuevo proyecto';
const OPEN_PROJECT_LABEL = 'Abrir proyecto de ejemplo';
const SAMPLE_PROJECT_ID = 'sample-project';

export function ProjectListScreen() {
  const router = useRouter();

  return (
    <PlaceholderScreen
      title={SCREEN_TITLE}
      links={[
        { label: NEW_PROJECT_LABEL, onPress: () => router.push('/projects/new') },
        {
          label: OPEN_PROJECT_LABEL,
          onPress: () =>
            router.push({
              pathname: '/projects/[projectId]',
              params: { projectId: SAMPLE_PROJECT_ID },
            }),
        },
      ]}
    />
  );
}
