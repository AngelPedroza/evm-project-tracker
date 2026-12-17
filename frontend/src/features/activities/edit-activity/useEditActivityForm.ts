import { useRouter } from 'expo-router';
import { Keyboard } from 'react-native';

import type { Id } from '@/shared/api/types';

import { progressFieldValues } from '../components/progressFieldValues';
import type { SaveFailureView } from '../components/saveFailure';
import type { DiscardGuard } from '../components/useDiscardGuard';
import { useDiscardGuard } from '../components/useDiscardGuard';
import type { FormFields } from '../components/useFormFields';
import { useFormFields } from '../components/useFormFields';

import type { EditValues } from './readEditInput';
import { readEditInput } from './readEditInput';
import type { ActivityDeletion } from './useDeleteActivity';
import { useDeleteActivity } from './useDeleteActivity';
import type { SaveActivityEditOptions } from './useSaveActivityEdit';
import { useSaveActivityEdit } from './useSaveActivityEdit';

export type EditActivityFormOptions = Omit<SaveActivityEditOptions, 'failureView'> & {
  deleteActivity: (projectId: Id, activityId: Id) => Promise<void>;
  /** The API answered 404: the activity was deleted, maybe from another device. */
  onActivityGone: () => void;
  onShowToast: (message: string) => void;
};

type EditActivityFormState = {
  fields: FormFields<EditValues>;
  discard: DiscardGuard;
  deletion: ActivityDeletion;
  save: () => Promise<void>;
  /** True while any write is running: the buttons that write are disabled. */
  isBusy: boolean;
};

/** The fields of "Editar actividad", its save and its delete. */
export function useEditActivityForm({
  deleteActivity,
  onActivityGone,
  onShowToast,
  ...saveOptions
}: EditActivityFormOptions): EditActivityFormState {
  const { projectId, activity, onReloadProject } = saveOptions;
  const router = useRouter();
  const fields = useFormFields<EditValues>({
    name: activity.name,
    ...progressFieldValues(activity),
  });
  const failureView: SaveFailureView = {
    showFieldErrors: fields.setErrors,
    showNotFound: onActivityGone,
    reloadProject: onReloadProject,
    showToast: onShowToast,
  };
  const { saveEdit, isSaving } = useSaveActivityEdit({ ...saveOptions, failureView });
  const activityId = activity.id;
  const deletion = useDeleteActivity({ projectId, activityId, deleteActivity, failureView });
  const isBusy = isSaving || deletion.isDeleting;
  const goBack = () => router.back();
  const discard = useDiscardGuard(fields.isChanged, goBack);

  async function save() {
    Keyboard.dismiss();
    const reading = readEditInput(fields.values);
    fields.setErrors(reading.errors ?? {});
    if (reading.input === null || isBusy) {
      return;
    }
    if (await saveEdit(reading.input)) {
      goBack();
    }
  }

  return { fields, discard, deletion, save, isBusy };
}
