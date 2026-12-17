import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';

import type { Activity, ActivityRenameInput, Id, ProgressInput } from '@/shared/api/types';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { TextField } from '@/shared/forms/TextField';
import { setNotice } from '@/shared/hooks/pendingNotice';
import { useApiMutation } from '@/shared/hooks/useApiMutation';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';

import { FormLayout } from '../components/FormLayout';
import { hasChanges } from '../components/hasChanges';
import { ProgressFields } from '../components/ProgressFields';
import { progressFieldValues } from '../components/progressFieldValues';
import { showSaveFailure } from '../components/saveFailure';
import type { SaveFailureView } from '../components/saveFailure';
import { TextButton } from '../components/TextButton';

import { ActivityBaseline } from './ActivityBaseline';
import { DeleteActivityDialog } from './DeleteActivityDialog';
import { formatLocalDay } from './formatLocalDay';
import { editChanges, readEditInput } from './readEditInput';
import type { EditValues } from './readEditInput';

const SAVE_LABEL = 'Guardar';
const NAME_LABEL = 'Nombre de la actividad';
const LAST_PROGRESS_TITLE = 'Último avance registrado';
const DELETE_LABEL = 'Eliminar actividad';
const SAVE_FAILED_MESSAGE = 'No se pudieron guardar los cambios. Inténtalo de nuevo.';
const PARTIAL_SAVE_FAILED_MESSAGE =
  'Se guardó el nombre, pero no el avance y el costo. Inténtalo de nuevo.';
const DELETE_FAILED_MESSAGE = 'No se pudo eliminar la actividad. Inténtalo de nuevo.';
const CORRECTION_SAVED_MESSAGE = 'Corrección guardada';
const ACTIVITY_DELETED_MESSAGE = 'Actividad eliminada';
const DISCARD_TITLE = '¿Descartar los cambios?';
const DISCARD_MESSAGE = 'La actividad quedará como estaba.';
const KEEP_EDITING_LABEL = 'Seguir editando';
const DISCARD_LABEL = 'Descartar';

type EditActivityFormProps = {
  title: string;
  projectId: Id;
  activity: Activity;
  renameActivity: (projectId: Id, activityId: Id, input: ActivityRenameInput) => Promise<void>;
  correctProgressUpdate: (
    projectId: Id,
    activityId: Id,
    updateId: Id,
    input: ProgressInput,
  ) => Promise<void>;
  deleteActivity: (projectId: Id, activityId: Id) => Promise<void>;
  /** The API answered 404: the activity was deleted, maybe from another device. */
  onActivityGone: () => void;
  onReloadProject: () => void;
  onShowToast: (message: string) => void;
};

/**
 * Corrects without reporting new progress: renames the activity and fixes the last
 * progress update, which keeps its date. The budget and the dates are read only.
 */
export function EditActivityForm({
  title,
  projectId,
  activity,
  renameActivity,
  correctProgressUpdate,
  deleteActivity,
  onActivityGone,
  onReloadProject,
  onShowToast,
}: EditActivityFormProps) {
  const router = useRouter();
  const rename = useApiMutation(renameActivity);
  const correct = useApiMutation(correctProgressUpdate);
  const remove = useApiMutation(deleteActivity);
  const [initialValues] = useState<EditValues>(() => ({
    name: activity.name,
    ...progressFieldValues(activity),
  }));
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrorMessages>({});
  const [isDiscardDialogVisible, setIsDiscardDialogVisible] = useState(false);
  const [isDeleteDialogVisible, setIsDeleteDialogVisible] = useState(false);
  const isBusy = rename.isSubmitting || correct.isSubmitting || remove.isSubmitting;
  const goBack = () => router.back();
  const failureView: SaveFailureView = {
    showFieldErrors: setErrors,
    showNotFound: onActivityGone,
    reloadProject: onReloadProject,
    showToast: onShowToast,
  };

  function change(edit: Partial<EditValues>) {
    setValues((current) => ({ ...current, ...edit }));
  }

  function close() {
    if (hasChanges(initialValues, values)) {
      setIsDiscardDialogVisible(true);
    } else {
      goBack();
    }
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

  /** Sends only what changed: first the name, then the correction. */
  async function save() {
    Keyboard.dismiss();
    const reading = readEditInput(values);
    setErrors(reading.errors ?? {});
    if (reading.input === null || isBusy) {
      return;
    }
    const { isNameChanged, isProgressChanged } = editChanges(activity, reading.input);
    if (isNameChanged) {
      const renamed = await rename.submit(projectId, activity.id, { name: reading.input.name });
      if (!renamed.succeeded) {
        showSaveFailure(renamed.error, SAVE_FAILED_MESSAGE, failureView);
        return;
      }
    }
    if (isProgressChanged && !(await correctLastProgress(reading.input.progress, isNameChanged))) {
      return;
    }
    if (isNameChanged || isProgressChanged) {
      setNotice(CORRECTION_SAVED_MESSAGE);
    }
    goBack();
  }

  async function confirmDelete() {
    setIsDeleteDialogVisible(false);
    const result = await remove.submit(projectId, activity.id);
    if (result.succeeded) {
      setNotice(ACTIVITY_DELETED_MESSAGE);
      router.dismissTo({ pathname: '/projects/[projectId]/activities', params: { projectId } });
      return;
    }
    showSaveFailure(result.error, DELETE_FAILED_MESSAGE, failureView);
  }

  return (
    <>
      <FormLayout
        title={title}
        onClose={close}
        action={{ label: SAVE_LABEL, onPress: save, isDisabled: isBusy }}
      >
        <TextField
          label={NAME_LABEL}
          value={values.name}
          onChangeText={(name) => change({ name })}
          error={errors.name}
        />
        <View style={styles.lastProgress}>
          <View style={styles.lastProgressHeading}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              {LAST_PROGRESS_TITLE}
            </Text>
            <Text style={styles.sectionNote}>
              {`Del ${formatLocalDay(activity.progressUpdatedAt)}. Corregirlo no cambia esa fecha.`}
            </Text>
          </View>
          <ProgressFields
            values={{ percentComplete: values.percentComplete, actualCost: values.actualCost }}
            onChange={change}
            errors={errors}
          />
        </View>
        <ActivityBaseline
          bac={activity.bac}
          startDate={activity.startDate}
          endDate={activity.endDate}
        />
        <TextButton
          label={DELETE_LABEL}
          onPress={() => setIsDeleteDialogVisible(true)}
          tone="danger"
          align="start"
          isDisabled={isBusy}
        />
      </FormLayout>
      <ConfirmDialog
        visible={isDiscardDialogVisible}
        title={DISCARD_TITLE}
        message={DISCARD_MESSAGE}
        cancelLabel={KEEP_EDITING_LABEL}
        confirmLabel={DISCARD_LABEL}
        onCancel={() => setIsDiscardDialogVisible(false)}
        onConfirm={goBack}
      />
      <DeleteActivityDialog
        visible={isDeleteDialogVisible}
        activityName={activity.name}
        onCancel={() => setIsDeleteDialogVisible(false)}
        onConfirm={confirmDelete}
      />
    </>
  );
}

const styles = StyleSheet.create({
  lastProgress: {
    gap: spacing.lg,
  },
  lastProgressHeading: {
    gap: spacing.xxs,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.text,
  },
  sectionNote: {
    ...typography.secondary,
    color: colors.textSecondary,
  },
});
