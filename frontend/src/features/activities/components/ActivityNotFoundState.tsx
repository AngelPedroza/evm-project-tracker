import { ErrorState } from '@/shared/ui/ErrorState';

const TITLE = 'Esta actividad ya no existe';
const MESSAGE = 'Puede que se haya eliminado desde otro dispositivo.';
const SHOW_ACTIVITIES_LABEL = 'Ver las actividades';

type ActivityNotFoundStateProps = {
  onShowActivities: () => void;
};

/** The activity is not in the project anymore, or the API answered 404 when saving it. */
export function ActivityNotFoundState({ onShowActivities }: ActivityNotFoundStateProps) {
  return (
    <ErrorState
      title={TITLE}
      message={MESSAGE}
      retryLabel={SHOW_ACTIVITIES_LABEL}
      onRetry={onShowActivities}
    />
  );
}
