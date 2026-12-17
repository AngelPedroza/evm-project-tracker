import type { Activity, ActivityRenameInput, Id, ProgressInput } from '@/shared/api/types';
import { setNotice } from '@/shared/hooks/pendingNotice';
import { useApiMutation } from '@/shared/hooks/useApiMutation';

import type { SaveFailureView } from '../components/saveFailure';
import { showSaveFailure } from '../components/saveFailure';

import type { EditInput } from './readEditInput';
import { editChanges } from './readEditInput';

const SAVE_FAILED_MESSAGE = 'No se pudieron guardar los cambios. Inténtalo de nuevo.';
const PARTIAL_SAVE_FAILED_MESSAGE =
  'Se guardó el nombre, pero no el avance y el costo. Inténtalo de nuevo.';
const CORRECTION_SAVED_MESSAGE = 'Corrección guardada';

export type SaveActivityEditOptions = {
  projectId: Id;
  activity: Activity;
  renameActivity: (projectId: Id, activityId: Id, input: ActivityRenameInput) => Promise<void>;
  correctProgressUpdate: (
    projectId: Id,
    activityId: Id,
    updateId: Id,
    input: ProgressInput,
  ) => Promise<void>;
  failureView: SaveFailureView;
  onReloadProject: () => void;
};

type ActivityEditSave = {
  /** Resolves `true` when every write needed was saved. */
  saveEdit: (input: EditInput) => Promise<boolean>;
  isSaving: boolean;
};

/** Sends only what changed: first the new name, then the correction of the last progress. */
export function useSaveActivityEdit({
  projectId,
  activity,
  renameActivity,
  correctProgressUpdate,
  failureView,
  onReloadProject,
}: SaveActivityEditOptions): ActivityEditSave {
  const rename = useApiMutation(renameActivity);
  const correct = useApiMutation(correctProgressUpdate);

  async function renameTo(name: string) {
    const result = await rename.submit(projectId, activity.id, { name });
    if (!result.succeeded) {
      showSaveFailure(result.error, SAVE_FAILED_MESSAGE, failureView);
    }
    return result.succeeded;
  }

  /** Corrects the last progress update. If the name was saved just before, says so on failure. */
  async function correctLastProgress(progress: ProgressInput, isNameSaved: boolean) {
    const result = await correct.submit(
      projectId,
      activity.id,
      activity.lastProgressUpdateId,
      progress,
    );
    if (result.succeeded) {
      return true;
    }
    if (isNameSaved) {
      onReloadProject();
    }
    const failedMessage = isNameSaved ? PARTIAL_SAVE_FAILED_MESSAGE : SAVE_FAILED_MESSAGE;
    showSaveFailure(result.error, failedMessage, failureView);
    return false;
  }

  async function saveEdit(input: EditInput) {
    const { isNameChanged, isProgressChanged } = editChanges(activity, input);
    if (isNameChanged && !(await renameTo(input.name))) {
      return false;
    }
    if (isProgressChanged && !(await correctLastProgress(input.progress, isNameChanged))) {
      return false;
    }
    if (isNameChanged || isProgressChanged) {
      setNotice(CORRECTION_SAVED_MESSAGE);
    }
    return true;
  }

  return { saveEdit, isSaving: rename.isSubmitting || correct.isSubmitting };
}
