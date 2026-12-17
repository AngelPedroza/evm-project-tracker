import { StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { Dialog } from '@/shared/ui/Dialog';

type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
};

/** Asks before deleting or discarding. The confirm label is red. */
export function ConfirmDialog({
  visible,
  title,
  message,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Dialog
      visible={visible}
      cancelLabel={cancelLabel}
      confirmLabel={confirmLabel}
      onCancel={onCancel}
      onConfirm={onConfirm}
      isDestructive
      style={styles.dialog}
    >
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
    </Dialog>
  );
}

const styles = StyleSheet.create({
  dialog: {
    marginHorizontal: spacing.huge,
    gap: spacing.lg,
    paddingTop: spacing.xxxl,
    paddingLeft: spacing.xxxl,
    paddingRight: spacing.md,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.barTitle,
    color: colors.text,
    paddingRight: spacing.xl,
  },
  /** The bottom margin sets the buttons a bit further from the text than the gap. */
  message: {
    ...typography.secondary,
    color: colors.textSecondary,
    paddingRight: spacing.xl,
    marginBottom: spacing.md,
  },
});
