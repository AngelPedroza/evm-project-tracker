import type { ApiError } from '@/shared/api/ApiError';
import { ErrorState } from '@/shared/ui/ErrorState';
import { LoadingState } from '@/shared/ui/LoadingState';

import { ProjectNotFoundState } from './ProjectNotFoundState';
import { NOT_FOUND_STATUS_CODE } from './saveFailure';

const LOADING_LABEL = 'Cargando el proyecto';
const LOAD_ERROR_TITLE = 'No se pudo cargar el proyecto';
const LOAD_ERROR_MESSAGE = 'Revisa tu conexión a internet e inténtalo de nuevo.';
const RETRY_LABEL = 'Reintentar';

type ProjectLoadStateProps = {
  /** `null` while the project is loading. */
  error: ApiError | null;
  onRetry: () => void;
  onBackToList: () => void;
};

/** What a form shows until the project it needs has loaded. */
export function ProjectLoadState({ error, onRetry, onBackToList }: ProjectLoadStateProps) {
  if (error === null) {
    return <LoadingState label={LOADING_LABEL} />;
  }
  if (error.statusCode === NOT_FOUND_STATUS_CODE) {
    return <ProjectNotFoundState onBackToList={onBackToList} />;
  }
  return (
    <ErrorState
      title={LOAD_ERROR_TITLE}
      message={LOAD_ERROR_MESSAGE}
      retryLabel={RETRY_LABEL}
      onRetry={onRetry}
    />
  );
}
