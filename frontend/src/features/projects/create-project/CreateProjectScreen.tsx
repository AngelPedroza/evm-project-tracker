import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Edge } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

import { createProject } from '@/shared/api/projectsApi';
import type { CreatedId, ProjectInput } from '@/shared/api/types';
import { fieldErrorsByName } from '@/shared/forms/fieldErrors';
import { useApiMutation } from '@/shared/hooks/useApiMutation';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { Toast } from '@/shared/ui/Toast';

import { hasFieldErrors } from '../components/apiErrorKinds';
import { FormTopBar } from '../components/FormTopBar';
import { ProjectForm } from '../components/ProjectForm';
import { EMPTY_PROJECT_FORM, readProjectForm } from '../components/projectFormValues';
import { useProjectForm } from '../components/useProjectForm';

const SCREEN_TITLE = 'Nuevo proyecto';
const CREATE_LABEL = 'Crear proyecto';
const STEP_LABEL = 'Paso 1 de 2';
const STEP_TITLE = 'Datos del proyecto';
const STEP_DESCRIPTION = 'Al crearlo pasas a registrar su primera actividad.';
const CREATE_FAILED_MESSAGE =
  'No se pudo crear el proyecto. Tus datos siguen aquí: inténtalo de nuevo.';
const DISCARD_DIALOG = {
  title: '¿Descartar el proyecto nuevo?',
  message: 'Se perderán los datos que escribiste.',
  cancelLabel: 'Seguir editando',
  confirmLabel: 'Descartar',
};

const FIRST_ACTIVITY_ROUTE = '/projects/[projectId]/new-activity';
/** Tells the activity form that it is step 2 of creating this project. */
const FIRST_ACTIVITY_FLAG = 'true';
const SAFE_AREA_EDGES: Edge[] = ['top', 'bottom'];
const STEP_TITLE_FONT_SIZE = 22;
const STEP_TITLE_LINE_HEIGHT = 28;

type CreateProjectScreenProps = {
  /** Sends the new project. The app leaves it out and uses the API; tests pass a fake. */
  saveProject?: (input: ProjectInput) => Promise<CreatedId>;
};

/** Step 1 of creating a project: its name and dates. Step 2 is its first activity. */
export function CreateProjectScreen({ saveProject = createProject }: CreateProjectScreenProps) {
  const router = useRouter();
  const form = useProjectForm(EMPTY_PROJECT_FORM);
  const creation = useApiMutation(saveProject);
  const [isDiscardDialogOpen, setIsDiscardDialogOpen] = useState(false);
  const [failureMessage, setFailureMessage] = useState<string | null>(null);
  const hideFailure = useCallback(() => setFailureMessage(null), []);

  async function create() {
    const reading = readProjectForm(form.values);
    if (!reading.isComplete) {
      form.setErrors(reading.errors);
      return;
    }
    const result = await creation.submit(reading.input);
    if (result.succeeded) {
      router.replace({
        pathname: FIRST_ACTIVITY_ROUTE,
        params: { projectId: result.data.id, first: FIRST_ACTIVITY_FLAG },
      });
      return;
    }
    if (hasFieldErrors(result.error)) {
      form.setErrors(fieldErrorsByName(result.error.errors));
      return;
    }
    setFailureMessage(CREATE_FAILED_MESSAGE);
  }

  function close() {
    if (form.hasChanges) {
      setIsDiscardDialogOpen(true);
      return;
    }
    router.back();
  }

  function discard() {
    setIsDiscardDialogOpen(false);
    router.back();
  }

  return (
    <SafeAreaView style={styles.screen} edges={SAFE_AREA_EDGES}>
      <FormTopBar
        title={SCREEN_TITLE}
        onClose={close}
        submit={{ label: CREATE_LABEL, onPress: create, isSubmitting: creation.isSubmitting }}
      />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.step}>
          <Text style={styles.stepLabel}>{STEP_LABEL}</Text>
          <Text style={styles.stepTitle} accessibilityRole="header">
            {STEP_TITLE}
          </Text>
          <Text style={styles.stepDescription}>{STEP_DESCRIPTION}</Text>
        </View>
        <ProjectForm values={form.values} errors={form.errors} onChange={form.change} />
      </ScrollView>
      <ConfirmDialog
        visible={isDiscardDialogOpen}
        {...DISCARD_DIALOG}
        onCancel={() => setIsDiscardDialogOpen(false)}
        onConfirm={discard}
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
    gap: spacing.xxl,
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.huge,
  },
  step: {
    gap: spacing.xxs,
  },
  stepLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  stepTitle: {
    ...typography.barTitle,
    fontSize: STEP_TITLE_FONT_SIZE,
    lineHeight: STEP_TITLE_LINE_HEIGHT,
    color: colors.text,
  },
  stepDescription: {
    ...typography.secondary,
    color: colors.textSecondary,
  },
});
