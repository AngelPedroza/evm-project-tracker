import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { createProject } from '@/shared/api/projectsApi';
import type { CreatedId, ProjectInput } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { ProjectForm } from '../components/ProjectForm';
import { ProjectFormLayout } from '../components/ProjectFormLayout';
import { EMPTY_PROJECT_FORM } from '../components/projectFormValues';
import { useProjectForm } from '../components/useProjectForm';
import { useCreateProject } from './useCreateProject';

const SCREEN_TITLE = 'Nuevo proyecto';
const CREATE_LABEL = 'Crear proyecto';
const STEP_LABEL = 'Paso 1 de 2';
const STEP_TITLE = 'Datos del proyecto';
const STEP_DESCRIPTION = 'Al crearlo pasas a registrar su primera actividad.';
const DISCARD_DIALOG = {
  title: '¿Descartar el proyecto nuevo?',
  message: 'Se perderán los datos que escribiste.',
  cancelLabel: 'Seguir editando',
  confirmLabel: 'Descartar',
};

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
  const { create, isCreating, failureMessage, hideFailure } = useCreateProject(form, saveProject);
  const [isDiscardDialogOpen, setIsDiscardDialogOpen] = useState(false);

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
    <ProjectFormLayout
      title={SCREEN_TITLE}
      onClose={close}
      submit={{ label: CREATE_LABEL, onPress: create, isSubmitting: isCreating }}
      discardDialog={{
        ...DISCARD_DIALOG,
        visible: isDiscardDialogOpen,
        onCancel: () => setIsDiscardDialogOpen(false),
        onConfirm: discard,
      }}
      failureMessage={failureMessage}
      onDismissFailure={hideFailure}
    >
      <View style={styles.step}>
        <Text style={styles.stepLabel}>{STEP_LABEL}</Text>
        <Text style={styles.stepTitle} accessibilityRole="header">
          {STEP_TITLE}
        </Text>
        <Text style={styles.stepDescription}>{STEP_DESCRIPTION}</Text>
      </View>
      <ProjectForm values={form.values} errors={form.errors} onChange={form.change} />
    </ProjectFormLayout>
  );
}

const styles = StyleSheet.create({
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
