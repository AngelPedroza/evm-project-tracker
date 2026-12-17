import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
};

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
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={styles.dialog} accessibilityRole="alert" accessibilityViewIsModal>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Pressable style={styles.action} accessibilityRole="button" onPress={onCancel}>
              <Text style={styles.actionLabel}>{cancelLabel}</Text>
            </Pressable>
            <Pressable style={styles.action} accessibilityRole="button" onPress={onConfirm}>
              <Text style={[styles.actionLabel, styles.confirmLabel]}>{confirmLabel}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.huge,
    backgroundColor: colors.overlay,
  },
  dialog: {
    width: '100%',
    gap: spacing.lg,
    paddingTop: spacing.xxxl,
    paddingLeft: spacing.xxxl,
    paddingRight: spacing.md,
    paddingBottom: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.barTitle,
    color: colors.text,
    paddingRight: spacing.xl,
  },
  message: {
    ...typography.secondary,
    color: colors.textSecondary,
    paddingRight: spacing.xl,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  action: {
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    ...typography.textButton,
    color: colors.text,
  },
  confirmLabel: {
    color: colors.danger,
  },
});
