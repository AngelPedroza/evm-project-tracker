import { useRouter } from 'expo-router';
import { useState } from 'react';

import type { Id } from '@/shared/api/types';
import { setNotice } from '@/shared/hooks/pendingNotice';
import { useApiMutation } from '@/shared/hooks/useApiMutation';

import type { SaveFailureView } from '../components/saveFailure';
import { showSaveFailure } from '../components/saveFailure';

const DELETE_FAILED_MESSAGE = 'No se pudo eliminar la actividad. Inténtalo de nuevo.';
const ACTIVITY_DELETED_MESSAGE = 'Actividad eliminada';

type DeleteActivityOptions = {
  projectId: Id;
  activityId: Id;
  deleteActivity: (projectId: Id, activityId: Id) => Promise<void>;
  failureView: SaveFailureView;
};

export type ActivityDeletion = {
  isDeleting: boolean;
  isDialogVisible: boolean;
  askToDelete: () => void;
  cancelDelete: () => void;
  confirmDelete: () => Promise<void>;
};

/** "Eliminar actividad": asks first, deletes, and goes back to the activities tab. */
export function useDeleteActivity({
  projectId,
  activityId,
  deleteActivity,
  failureView,
}: DeleteActivityOptions): ActivityDeletion {
  const router = useRouter();
  const { submit, isSubmitting } = useApiMutation(deleteActivity);
  const [isDialogVisible, setIsDialogVisible] = useState(false);

  async function confirmDelete() {
    setIsDialogVisible(false);
    const result = await submit(projectId, activityId);
    if (result.succeeded) {
      setNotice(ACTIVITY_DELETED_MESSAGE);
      router.dismissTo({ pathname: '/projects/[projectId]/activities', params: { projectId } });
      return;
    }
    showSaveFailure(result.error, DELETE_FAILED_MESSAGE, failureView);
  }

  return {
    isDeleting: isSubmitting,
    isDialogVisible,
    askToDelete: () => setIsDialogVisible(true),
    cancelDelete: () => setIsDialogVisible(false),
    confirmDelete,
  };
}
