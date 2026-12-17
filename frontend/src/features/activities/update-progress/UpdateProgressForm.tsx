import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';

import type { Activity, CreatedId, Id, ProgressInput } from '@/shared/api/types';
import { formatMoney } from '@/shared/format/formatMoney';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { setNotice } from '@/shared/hooks/pendingNotice';
import { useApiMutation } from '@/shared/hooks/useApiMutation';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';

import { LastUpdateLine } from '../activities-tab/LastUpdateLine';
import { FormLayout } from '../components/FormLayout';
import { hasChanges } from '../components/hasChanges';
import { ProgressFields } from '../components/ProgressFields';
import { progressFieldValues } from '../components/progressFieldValues';
import { readProgressInput } from '../components/readProgressInput';
import { showSaveFailure } from '../components/saveFailure';

import { currentValueHelpTexts } from './currentValueHelpTexts';

const SAVE_LABEL = 'Guardar';
const BUDGET_LABEL = 'Presupuesto de la actividad';
const SAVE_FAILED_MESSAGE = 'No se pudo guardar la actualización. Inténtalo de nuevo.';
const PROGRESS_UPDATED_MESSAGE = 'Avance actualizado';
const DISCARD_TITLE = '¿Descartar la actualización?';
const DISCARD_MESSAGE = 'El avance y el costo quedarán como estaban.';
const KEEP_EDITING_LABEL = 'Seguir editando';
const DISCARD_LABEL = 'Descartar';

type UpdateProgressFormProps = {
  title: string;
  projectId: Id;
  activity: Activity;
  addProgressUpdate: (projectId: Id, activityId: Id, input: ProgressInput) => Promise<CreatedId>;
  /** The API answered 404: the activity was deleted, maybe from another device. */
  onActivityGone: () => void;
  onReloadProject: () => void;
};

/**
 * The two values that change over time, filled with the current ones. Saving adds a
 * new progress update: it never rewrites the previous one.
 */
export function UpdateProgressForm({
  title,
  projectId,
  activity,
  addProgressUpdate,
  onActivityGone,
  onReloadProject,
}: UpdateProgressFormProps) {
  const router = useRouter();
  const { submit, isSubmitting } = useApiMutation(addProgressUpdate);
  const [initialValues] = useState(() => progressFieldValues(activity));
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrorMessages>({});
  const [isDiscardDialogVisible, setIsDiscardDialogVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const hideToast = useCallback(() => setToastMessage(null), []);
  const goBack = () => router.back();

  function close() {
    if (hasChanges(initialValues, values)) {
      setIsDiscardDialogVisible(true);
    } else {
      goBack();
    }
  }

  async function save() {
    Keyboard.dismiss();
    const reading = readProgressInput(values);
    setErrors(reading.errors ?? {});
    if (reading.input === null || isSubmitting) {
      return;
    }
    const result = await submit(projectId, activity.id, reading.input);
    if (result.succeeded) {
      setNotice(PROGRESS_UPDATED_MESSAGE);
      goBack();
      return;
    }
    showSaveFailure(result.error, SAVE_FAILED_MESSAGE, {
      showFieldErrors: setErrors,
      showNotFound: onActivityGone,
      reloadProject: onReloadProject,
      showToast: setToastMessage,
    });
  }

  return (
    <>
      <FormLayout
        title={title}
        onClose={close}
        action={{ label: SAVE_LABEL, onPress: save, isDisabled: isSubmitting }}
        toastMessage={toastMessage}
        onToastDismiss={hideToast}
      >
        <View style={styles.heading}>
          <Text style={styles.name} accessibilityRole="header">
            {activity.name}
          </Text>
          <Text style={styles.budget}>{`${BUDGET_LABEL}: ${formatMoney(activity.bac)}`}</Text>
          <LastUpdateLine
            daysSinceProgressUpdate={activity.daysSinceProgressUpdate}
            progressUpdatedAt={activity.progressUpdatedAt}
            plannedPercentAtLastUpdate={activity.plannedPercentAtLastUpdate}
            plannedPercent={activity.plannedPercent}
          />
        </View>
        <ProgressFields
          values={values}
          onChange={(change) => setValues((current) => ({ ...current, ...change }))}
          errors={errors}
          helpTexts={currentValueHelpTexts(initialValues)}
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
    </>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: spacing.xs,
  },
  name: {
    ...typography.sectionTitle,
    color: colors.text,
  },
  budget: {
    ...typography.status,
    color: colors.textSecondary,
  },
});
