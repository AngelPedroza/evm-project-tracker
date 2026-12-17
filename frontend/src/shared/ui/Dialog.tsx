import type { ReactNode } from 'react';
import {
  Modal,
  Pressable,
  type StyleProp,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type DialogProps = {
  visible: boolean;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
  /** For an action that deletes or discards: it is announced as an alert and its label is red. */
  isDestructive?: boolean;
  /** The card's margin to the sides of the screen, its padding and the gap between its parts. */
  style: StyleProp<ViewStyle>;
  children: ReactNode;
};

/**
 * The frame common to every dialog: a card over a dark backdrop with its content and, at the
 * bottom right, the cancel and confirm buttons. The back button of the phone cancels.
 */
export function Dialog({
  visible,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  isDestructive = false,
  style,
  children,
}: DialogProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View
          style={[styles.card, style]}
          accessibilityRole={isDestructive ? 'alert' : undefined}
          accessibilityViewIsModal
        >
          {children}
          <View style={styles.actions}>
            <Pressable style={styles.action} accessibilityRole="button" onPress={onCancel}>
              <Text style={styles.actionLabel}>{cancelLabel}</Text>
            </Pressable>
            <Pressable style={styles.action} accessibilityRole="button" onPress={onConfirm}>
              <Text style={[styles.actionLabel, isDestructive && styles.destructiveLabel]}>
                {confirmLabel}
              </Text>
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
    justifyContent: 'center',
    backgroundColor: colors.overlay,
  },
  card: {
    borderRadius: radius.xl,
    backgroundColor: colors.background,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.xs,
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
  destructiveLabel: {
    color: colors.danger,
  },
});
