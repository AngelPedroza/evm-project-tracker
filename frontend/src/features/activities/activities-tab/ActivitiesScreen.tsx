import { useRouter } from 'expo-router';

import { PlaceholderScreen } from '../components/PlaceholderScreen';

const SCREEN_TITLE = 'Actividades';
const NEW_ACTIVITY_LABEL = 'Nueva actividad';
const UPDATE_PROGRESS_LABEL = 'Actualizar avance';
const EDIT_ACTIVITY_LABEL = 'Editar';
const SAMPLE_ACTIVITY_ID = 'sample-activity';

type ActivitiesScreenProps = {
  projectId: string;
  activityId?: string;
};

export function ActivitiesScreen({ projectId, activityId }: ActivitiesScreenProps) {
  const router = useRouter();
  const activityParams = { projectId, activityId: activityId ?? SAMPLE_ACTIVITY_ID };

  return (
    <PlaceholderScreen
      title={SCREEN_TITLE}
      params={{ projectId, activityId }}
      links={[
        {
          label: NEW_ACTIVITY_LABEL,
          onPress: () =>
            router.push({ pathname: '/projects/[projectId]/new-activity', params: { projectId } }),
        },
        {
          label: UPDATE_PROGRESS_LABEL,
          onPress: () =>
            router.push({
              pathname: '/projects/[projectId]/activity/[activityId]/update-progress',
              params: activityParams,
            }),
        },
        {
          label: EDIT_ACTIVITY_LABEL,
          onPress: () =>
            router.push({
              pathname: '/projects/[projectId]/activity/[activityId]/edit',
              params: activityParams,
            }),
        },
      ]}
    />
  );
}
