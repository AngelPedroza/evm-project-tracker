import { TextField } from '@/shared/forms/TextField';

import { DiscardChangesDialog } from '../components/DiscardChangesDialog';
import { FormLayout } from '../components/FormLayout';
import { TextButton } from '../components/TextButton';

import { ActivityBaseline } from './ActivityBaseline';
import { DeleteActivityDialog } from './DeleteActivityDialog';
import { LastProgressSection } from './LastProgressSection';
import type { EditActivityFormOptions } from './useEditActivityForm';
import { useEditActivityForm } from './useEditActivityForm';

const SAVE_LABEL = 'Guardar';
const NAME_LABEL = 'Nombre de la actividad';
const DELETE_LABEL = 'Eliminar actividad';
const DISCARD_TITLE = '¿Descartar los cambios?';
const DISCARD_MESSAGE = 'La actividad quedará como estaba.';

type EditActivityFormProps = EditActivityFormOptions & {
  title: string;
};

/**
 * Corrects without reporting new progress: renames the activity and fixes the last
 * progress update, which keeps its date. The budget and the dates are read only.
 */
export function EditActivityForm({ title, ...options }: EditActivityFormProps) {
  const { activity } = options;
  const { fields, discard, deletion, save, isBusy } = useEditActivityForm(options);
  const { values, change, errors } = fields;

  return (
    <>
      <FormLayout
        title={title}
        onClose={discard.close}
        action={{ label: SAVE_LABEL, onPress: save, isDisabled: isBusy }}
      >
        <TextField
          label={NAME_LABEL}
          value={values.name}
          onChangeText={(name) => change({ name })}
          error={errors.name}
        />
        <LastProgressSection
          progressUpdatedAt={activity.progressUpdatedAt}
          values={values}
          onChange={change}
          errors={errors}
        />
        <ActivityBaseline
          bac={activity.bac}
          startDate={activity.startDate}
          endDate={activity.endDate}
        />
        <TextButton
          label={DELETE_LABEL}
          onPress={deletion.askToDelete}
          tone="danger"
          align="start"
          isDisabled={isBusy}
        />
      </FormLayout>
      <DiscardChangesDialog guard={discard} title={DISCARD_TITLE} message={DISCARD_MESSAGE} />
      <DeleteActivityDialog
        visible={deletion.isDialogVisible}
        activityName={activity.name}
        onCancel={deletion.cancelDelete}
        onConfirm={deletion.confirmDelete}
      />
    </>
  );
}
