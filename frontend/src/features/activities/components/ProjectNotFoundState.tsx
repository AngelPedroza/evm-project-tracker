import { ErrorState } from '@/shared/ui/ErrorState';

const TITLE = 'Este proyecto ya no existe';
const MESSAGE =
  'Puede que lo hayan eliminado. Vuelve a la lista para ver los proyectos disponibles.';
const BACK_TO_LIST_LABEL = 'Volver a la lista';

type ProjectNotFoundStateProps = {
  onBackToList: () => void;
};

/** The API answered 404 for the project: it was deleted, maybe from another device. */
export function ProjectNotFoundState({ onBackToList }: ProjectNotFoundStateProps) {
  return (
    <ErrorState
      title={TITLE}
      message={MESSAGE}
      retryLabel={BACK_TO_LIST_LABEL}
      onRetry={onBackToList}
    />
  );
}
