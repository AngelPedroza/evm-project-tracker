import type { Id, ProjectInput } from '@/shared/api/types';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';

import { ProjectForm } from '../components/ProjectForm';
import { ProjectFormLayout } from '../components/ProjectFormLayout';
import type { ProjectFormValues } from '../components/projectFormValues';
import { useProjectForm } from '../components/useProjectForm';
import { useEditProjectDialogs } from './useEditProjectDialogs';
import { useSaveProjectChanges } from './useSaveProjectChanges';

export const EDIT_PROJECT_TITLE = 'Editar proyecto';
const SAVE_LABEL = 'Guardar';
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
  const form = useProjectForm(initialValues);
  const dialogs = useEditProjectDialogs(form.hasChanges, onReload);
  const { save, isSaving, failureMessage, hideFailure } = useSaveProjectChanges({
    form,
    projectId,
    saveProject,
    onConflict: dialogs.showConflict,
    onNotFound: onReload,
  });

  return (
    <ProjectFormLayout
      title={EDIT_PROJECT_TITLE}
      onClose={dialogs.close}
      submit={{ label: SAVE_LABEL, onPress: save, isSubmitting: isSaving }}
      discardDialog={{
        ...DISCARD_DIALOG,
        visible: dialogs.openDialog === 'discard',
        onCancel: dialogs.closeDialog,
        onConfirm: dialogs.discard,
      }}
      failureMessage={failureMessage}
      onDismissFailure={hideFailure}
      extraDialog={
        <ConfirmDialog
          visible={dialogs.openDialog === 'conflict'}
          {...CONFLICT_DIALOG}
          onCancel={dialogs.closeDialog}
          onConfirm={dialogs.reload}
        />
      }
    >
      <ProjectForm values={form.values} errors={form.errors} onChange={form.change} />
    </ProjectFormLayout>
  );
}
