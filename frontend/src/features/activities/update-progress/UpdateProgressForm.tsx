import { DiscardChangesDialog } from '../components/DiscardChangesDialog';
import { FormLayout } from '../components/FormLayout';
import { ProgressFields } from '../components/ProgressFields';

import { ActivityHeading } from './ActivityHeading';
import { currentValueHelpTexts } from './currentValueHelpTexts';
import type { UpdateProgressFormOptions } from './useUpdateProgressForm';
import { useUpdateProgressForm } from './useUpdateProgressForm';

const SAVE_LABEL = 'Guardar';
const DISCARD_TITLE = '¿Descartar la actualización?';
const DISCARD_MESSAGE = 'El avance y el costo quedarán como estaban.';

type UpdateProgressFormProps = UpdateProgressFormOptions & {
  title: string;
};

/**
 * The two values that change over time, filled with the current ones. Saving adds a
 * new progress update: it never rewrites the previous one.
 */
export function UpdateProgressForm({ title, ...options }: UpdateProgressFormProps) {
  const form = useUpdateProgressForm(options);
  const { values, change, errors, initialValues } = form.fields;
  const saveAction = { label: SAVE_LABEL, onPress: form.save, isDisabled: form.isSubmitting };

  return (
    <>
      <FormLayout
        title={title}
        onClose={form.discard.close}
        action={saveAction}
        toastMessage={form.toastMessage}
        onToastDismiss={form.hideToast}
      >
        <ActivityHeading activity={options.activity} />
        <ProgressFields
          values={values}
          onChange={change}
          errors={errors}
          helpTexts={currentValueHelpTexts(initialValues)}
        />
      </FormLayout>
      <DiscardChangesDialog guard={form.discard} title={DISCARD_TITLE} message={DISCARD_MESSAGE} />
    </>
  );
}
