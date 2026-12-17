import { useRouter } from 'expo-router';

import { deleteProject } from '@/shared/api/projectsApi';
import type { Id } from '@/shared/api/types';
import { setNotice } from '@/shared/hooks/pendingNotice';
import { useApiMutation } from '@/shared/hooks/useApiMutation';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';

import { isNotFound } from './apiErrorKinds';
import { deleteProjectMessage } from './deleteProjectMessage';

const CANCEL_LABEL = 'Cancelar';
const DELETE_LABEL = 'Eliminar';
const PROJECT_DELETED_MESSAGE = 'Proyecto eliminado';
const PROJECT_LIST_ROUTE = '/';

type DeleteProjectDialogProps = {
  visible: boolean;
  projectId: Id;
  projectName: string;
  activityCount: number;
  onCancel: () => void;
  /** The API could not delete the project, so it stays as it was. */
  onFailed: () => void;
  /** Deletes the project. The app leaves it out and uses the API; tests pass a fake. */
  removeProject?: (projectId: Id) => Promise<void>;
};

/**
 * Asks before deleting a project and its activities. After deleting it goes back to the list.
 * A project that no longer exists counts as deleted.
 */
export function DeleteProjectDialog({
  visible,
  projectId,
  projectName,
  activityCount,
  onCancel,
  onFailed,
  removeProject = deleteProject,
}: DeleteProjectDialogProps) {
  const router = useRouter();
  const deletion = useApiMutation(removeProject);

  async function confirm() {
    const result = await deletion.submit(projectId);
    if (result.succeeded || isNotFound(result.error)) {
      setNotice(PROJECT_DELETED_MESSAGE);
      router.dismissTo(PROJECT_LIST_ROUTE);
      return;
    }
    onFailed();
  }

  return (
    <ConfirmDialog
      visible={visible}
      title={`¿Eliminar «${projectName}»?`}
      message={deleteProjectMessage(activityCount)}
      cancelLabel={CANCEL_LABEL}
      confirmLabel={DELETE_LABEL}
      onCancel={onCancel}
      onConfirm={confirm}
    />
  );
}
