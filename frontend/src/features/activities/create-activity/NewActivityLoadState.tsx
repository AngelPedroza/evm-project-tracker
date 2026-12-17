import { useRouter } from 'expo-router';

import type { ApiError } from '@/shared/api/ApiError';

import { ProjectLoadState } from '../components/ProjectLoadState';
import { ProjectNotFoundState } from '../components/ProjectNotFoundState';

const LIST_ROUTE = '/';

type NewActivityLoadStateProps = {
  /** The API answered 404 when saving: the project was deleted, maybe from another device. */
  isProjectGone: boolean;
  /** `null` while the project is loading. */
  error: ApiError | null;
  onRetry: () => void;
};

/** What "Nueva actividad" shows while it has no project to add the activity to. */
export function NewActivityLoadState({ isProjectGone, error, onRetry }: NewActivityLoadStateProps) {
  const router = useRouter();
  const backToList = () => router.dismissTo(LIST_ROUTE);

  if (isProjectGone) {
    return <ProjectNotFoundState onBackToList={backToList} />;
  }
  return <ProjectLoadState error={error} onRetry={onRetry} onBackToList={backToList} />;
}
