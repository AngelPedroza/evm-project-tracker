import { useRouter } from 'expo-router';

import { PlaceholderScreen } from '../components/PlaceholderScreen';

const SCREEN_TITLE = 'Editar proyecto';
const CANCEL_LABEL = 'Cancelar';

type EditProjectScreenProps = {
  projectId: string;
};

export function EditProjectScreen({ projectId }: EditProjectScreenProps) {
  const router = useRouter();

  return (
    <PlaceholderScreen
      title={SCREEN_TITLE}
      params={{ projectId }}
      links={[{ label: CANCEL_LABEL, onPress: () => router.back() }]}
    />
  );
}
