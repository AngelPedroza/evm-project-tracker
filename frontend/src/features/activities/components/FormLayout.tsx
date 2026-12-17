import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Edge } from 'react-native-safe-area-context';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { Toast } from '@/shared/ui/Toast';

import { FormBar } from './FormBar';
import type { FormBarAction } from './FormBar';

const SAFE_AREA_EDGES: Edge[] = ['top', 'bottom'];

type FormLayoutProps = {
  title: string;
  onClose: () => void;
  action?: FormBarAction;
  /** A message at the bottom that hides itself, for example a save error. */
  toastMessage?: string | null;
  onToastDismiss?: () => void;
  children: ReactNode;
};

/**
 * The frame of the activity forms: the bar, then the fields in a scroll view.
 * A tap outside the fields closes the keyboard: the numeric keyboard of iOS has
 * no key to close it.
 */
export function FormLayout({
  title,
  onClose,
  action,
  toastMessage,
  onToastDismiss,
  children,
}: FormLayoutProps) {
  return (
    <SafeAreaView style={styles.screen} edges={SAFE_AREA_EDGES}>
      <FormBar title={title} onClose={onClose} action={action} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets
      >
        {children}
      </ScrollView>
      {toastMessage && onToastDismiss ? (
        <Toast message={toastMessage} onDismiss={onToastDismiss} />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: spacing.xxl,
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.huge,
  },
});
