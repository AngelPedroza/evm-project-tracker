import { useRouter } from 'expo-router';

import type { ApiError } from '@/shared/api/ApiError';
import type { Id } from '@/shared/api/types';

import { ActivityNotFoundState } from './ActivityNotFoundState';
import { FormLayout } from './FormLayout';
import { ProjectLoadState } from './ProjectLoadState';

const LIST_ROUTE = '/';

type ActivityFormFallbackProps = {
  title: string;
  projectId: Id;
  /** Without the project, it shows the load state; with it, that the activity is gone. */
  isProjectLoaded: boolean;
  loadError: ApiError | null;
  onRetry: () => void;
};

/** What the forms of an existing activity show while there is no activity to edit. */
export function ActivityFormFallback({
  title,
  projectId,
  isProjectLoaded,
  loadError,
  onRetry,
}: ActivityFormFallbackProps) {
  const router = useRouter();

  return (
    <FormLayout title={title} onClose={() => router.back()}>
      {isProjectLoaded ? (
        <ActivityNotFoundState
          onShowActivities={() =>
            router.dismissTo({
              pathname: '/projects/[projectId]/activities',
              params: { projectId },
            })
          }
        />
      ) : (
        <ProjectLoadState
          error={loadError}
          onRetry={onRetry}
          onBackToList={() => router.dismissTo(LIST_ROUTE)}
        />
      )}
    </FormLayout>
  );
}
