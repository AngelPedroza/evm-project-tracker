import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { LoadingState } from '@/shared/ui/LoadingState';

const LOADING_LABEL = 'Cargando las actividades';
const ERROR_TITLE = 'No se pudieron cargar las actividades';
const ERROR_MESSAGE = 'Revisa tu conexión e inténtalo de nuevo.';
const RETRY_LABEL = 'Reintentar';
const EMPTY_TITLE = 'Aún no hay actividades';
const EMPTY_MESSAGE = 'Agrega la primera para calcular los indicadores del proyecto.';
const NEW_ACTIVITY_LABEL = 'Nueva actividad';

type ActivitiesTabFallbackProps = {
  /** The last read of the project failed. */
  hasLoadError: boolean;
  /** True until the first read of the project ends. */
  isLoading: boolean;
  onRetry: () => void;
  onNewActivity: () => void;
};

/**
 * What the tab shows while there is no activity to choose: the project failed to load,
 * is still loading, or has no activities yet.
 */
export function ActivitiesTabFallback({
  hasLoadError,
  isLoading,
  onRetry,
  onNewActivity,
}: ActivitiesTabFallbackProps) {
  if (hasLoadError) {
    return (
      <ErrorState
        title={ERROR_TITLE}
        message={ERROR_MESSAGE}
        retryLabel={RETRY_LABEL}
        onRetry={onRetry}
      />
    );
  }
  if (isLoading) {
    return <LoadingState label={LOADING_LABEL} />;
  }
  return (
    <EmptyState
      title={EMPTY_TITLE}
      message={EMPTY_MESSAGE}
      action={{ label: NEW_ACTIVITY_LABEL, onPress: onNewActivity }}
    />
  );
}
