import { useRouter } from 'expo-router';
import { useState } from 'react';

import type { Id } from '@/shared/api/types';
import { setNotice } from '@/shared/hooks/pendingNotice';

import type { DiscardGuard } from '../components/useDiscardGuard';
import { useDiscardGuard } from '../components/useDiscardGuard';

import type { CreateActivityFormState } from './useCreateActivityForm';

const ACTIVITY_CREATED_MESSAGE = 'Actividad creada';
const ACTIVITY_SAVED_MESSAGE = 'Actividad guardada';

type CreateActivityActionsOptions = {
  projectId: Id;
  isFirstActivity: boolean;
  form: Pick<CreateActivityFormState, 'fields' | 'saveActivity' | 'showToast'>;
};

type CreateActivityActions = {
  /** The activities saved with "Guardar y agregar otra actividad" on this visit, in order. */
  savedActivityNames: string[];
  discard: DiscardGuard;
  create: () => Promise<void>;
  saveAndAddAnother: () => Promise<void>;
  /** "Omitir por ahora" or "Terminar con…": opens the project. */
  finish: () => void;
};

/**
 * What the buttons of "Nueva actividad" do. Opened from the activities tab, the form goes back
 * to it with the new activity chosen. As the second step of a new project, it ends in the
 * project, and "Guardar y agregar otra actividad" stays with the form blank for the next one.
 */
export function useCreateActivityActions({
  projectId,
  isFirstActivity,
  form,
}: CreateActivityActionsOptions): CreateActivityActions {
  const router = useRouter();
  const [savedActivityNames, setSavedActivityNames] = useState<string[]>([]);
  const openProject = () =>
    router.replace({ pathname: '/projects/[projectId]', params: { projectId } });
  const leave = isFirstActivity ? openProject : () => router.back();
  const discard = useDiscardGuard(form.fields.isChanged, leave);

  function showCreatedActivity(activityId: Id) {
    setNotice(ACTIVITY_CREATED_MESSAGE);
    if (isFirstActivity) {
      openProject();
      return;
    }
    router.dismissTo({
      pathname: '/projects/[projectId]/activities',
      params: { projectId, activityId },
    });
  }

  async function create() {
    const saved = await form.saveActivity();
    if (saved !== null) {
      showCreatedActivity(saved.id);
    }
  }

  async function saveAndAddAnother() {
    const saved = await form.saveActivity();
    if (saved === null) {
      return;
    }
    setSavedActivityNames((names) => [...names, saved.name]);
    form.fields.resetValues();
    form.showToast(ACTIVITY_SAVED_MESSAGE);
  }

  return { savedActivityNames, discard, create, saveAndAddAnother, finish: openProject };
}
