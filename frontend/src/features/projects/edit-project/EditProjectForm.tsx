import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Edge } from 'react-native-safe-area-context';

import type { ApiError } from '@/shared/api/ApiError';
import type { Id, ProjectInput } from '@/shared/api/types';
import { fieldErrorsByName } from '@/shared/forms/fieldErrors';
import { setNotice } from '@/shared/hooks/pendingNotice';
import { useApiMutation } from '@/shared/hooks/useApiMutation';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { Toast } from '@/shared/ui/Toast';

import { hasFieldErrors, isConflict, isNotFound } from '../components/apiErrorKinds';
import { FormTopBar } from '../components/FormTopBar';
import { ProjectForm } from '../components/ProjectForm';
import { readProjectForm } from '../components/projectFormValues';
import type { ProjectFormValues } from '../components/projectFormValues';
import { useProjectForm } from '../components/useProjectForm';

export const EDIT_PROJECT_TITLE = 'Editar proyecto';
const SAVE_LABEL = 'Guardar';
const SAVE_FAILED_MESSAGE = 'No se pudo guardar el proyecto. Inténtalo de nuevo.';
const CHANGES_SAVED_MESSAGE = 'Cambios guardados';
const DISCARD_DIALOG = {
  title: '¿Descartar los cambios?',
  message: 'El proyecto quedará como estaba.',
  cancelLabel: 'Seguir editando',
  confirmLabel: 'Descartar',
};
const CONFLICT_DIALOG = {
  title: 'El proyecto cambió',
  message:
    'Alguien lo modificó mientras lo editabas y tus cambios no se guardaron. Vuelve a cargarlo para ver sus datos actuales.',
  cancelLabel: 'Cancelar',
  confirmLabel: 'Volver a cargar',
};
const SAFE_AREA_EDGES: Edge[] = ['top', 'bottom'];

type OpenDialog = 'discard' | 'conflict' | null;

type EditProjectFormProps = {
  projectId: Id;
  /** The values the project has now. The form starts with them. */
  initialValues: ProjectFormValues;
  saveProject: (projectId: Id, input: ProjectInput) => Promise<void>;
  /** Reads the project again. The screen shows the new data or why it could not be read. */
  onReload: () => void;
};

/** The form of "Editar proyecto", already filled with the project's name and dates. */
export function EditProjectForm({
  projectId,
  initialValues,
  saveProject,
  onReload,
}: EditProjectFormProps) {
  const router = useRouter();
  const form = useProjectForm(initialValues);
  const saving = useApiMutation(saveProject);
  const [openDialog, setOpenDialog] = useState<OpenDialog>(null);
  const [failureMessage, setFailureMessage] = useState<string | null>(null);
  const hideFailure = useCallback(() => setFailureMessage(null), []);
  const closeDialog = () => setOpenDialog(null);

  async function save() {
    if (!form.hasChanges) {
      router.back();
      return;
    }
    const reading = readProjectForm(form.values);
    if (!reading.isComplete) {
      form.setErrors(reading.errors);
      return;
    }
    const result = await saving.submit(projectId, reading.input);
    if (result.succeeded) {
      setNotice(CHANGES_SAVED_MESSAGE);
      router.back();
      return;
    }
    showSaveError(result.error);
  }

  function showSaveError(error: ApiError) {
    if (hasFieldErrors(error)) {
      form.setErrors(fieldErrorsByName(error.errors));
    } else if (isConflict(error)) {
      setOpenDialog('conflict');
    } else if (isNotFound(error)) {
      onReload();
    } else {
      setFailureMessage(SAVE_FAILED_MESSAGE);
    }
  }

  function close() {
    if (form.hasChanges) {
      setOpenDialog('discard');
      return;
    }
    router.back();
  }

  function discard() {
    closeDialog();
    router.back();
  }

  function reload() {
    closeDialog();
    onReload();
  }

  return (
    <SafeAreaView style={styles.screen} edges={SAFE_AREA_EDGES}>
      <FormTopBar
        title={EDIT_PROJECT_TITLE}
        onClose={close}
        submit={{ label: SAVE_LABEL, onPress: save, isSubmitting: saving.isSubmitting }}
      />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <ProjectForm values={form.values} errors={form.errors} onChange={form.change} />
      </ScrollView>
      <ConfirmDialog
        visible={openDialog === 'discard'}
        {...DISCARD_DIALOG}
        onCancel={closeDialog}
        onConfirm={discard}
      />
      <ConfirmDialog
        visible={openDialog === 'conflict'}
        {...CONFLICT_DIALOG}
        onCancel={closeDialog}
        onConfirm={reload}
      />
      {failureMessage ? <Toast message={failureMessage} onDismiss={hideFailure} /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.huge,
  },
});
