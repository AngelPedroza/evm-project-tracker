import type { ComponentProps, ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import type { Edge } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { Toast } from '@/shared/ui/Toast';

import type { FormSubmit } from './FormTopBar';
import { FormTopBar } from './FormTopBar';

const SAFE_AREA_EDGES: Edge[] = ['top', 'bottom'];

type ProjectFormLayoutProps = {
  title: string;
  onClose: () => void;
  submit: FormSubmit;
  /** Asks whether to discard the changes when the form is closed with changes. */
  discardDialog: ComponentProps<typeof ConfirmDialog>;
  /** Why the last save failed, shown in a toast. With `null` there is no toast. */
  failureMessage: string | null;
  onDismissFailure: () => void;
  /** Another dialog of the screen, placed after the discard one. */
  extraDialog?: ReactNode;
  /** What scrolls under the bar: the form and anything above it. */
  children: ReactNode;
};

/**
 * The screen of "Nuevo proyecto" and "Editar proyecto": the bar with close and the main
 * action, the content that scrolls under it, the discard confirmation and the failure toast.
 */
export function ProjectFormLayout({
  title,
  onClose,
  submit,
  discardDialog,
  failureMessage,
  onDismissFailure,
  extraDialog,
  children,
}: ProjectFormLayoutProps) {
  return (
    <SafeAreaView style={styles.screen} edges={SAFE_AREA_EDGES}>
      <FormTopBar title={title} onClose={onClose} submit={submit} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      <ConfirmDialog {...discardDialog} />
      {extraDialog}
      {failureMessage ? <Toast message={failureMessage} onDismiss={onDismissFailure} /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    /** Separates the step heading of "Nuevo proyecto" from the form. "Editar proyecto" has only the form. */
    gap: spacing.xxl,
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.huge,
  },
});
