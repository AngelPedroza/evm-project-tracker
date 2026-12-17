import { useRouter } from 'expo-router';

import { PlaceholderScreen } from './components/PlaceholderScreen';

const SCREEN_TITLE = 'Resumen del proyecto';
const BACK_TO_LIST_LABEL = 'Volver a proyectos';
const EDIT_PROJECT_LABEL = 'Editar proyecto';

type ProjectSummaryScreenProps = {
  projectId: string;
};

export function ProjectSummaryScreen({ projectId }: ProjectSummaryScreenProps) {
  const router = useRouter();

  return (
    <PlaceholderScreen
      title={SCREEN_TITLE}
      params={{ projectId }}
      links={[
        { label: BACK_TO_LIST_LABEL, onPress: () => router.dismissTo('/') },
        {
          label: EDIT_PROJECT_LABEL,
          onPress: () =>
            router.push({ pathname: '/projects/[projectId]/edit', params: { projectId } }),
        },
      ]}
    />
  );
}
