import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const TOAST_DURATION_MS = 4000;
const DEFAULT_BOTTOM_OFFSET = 40;

type ToastProps = {
  message: string;
  onDismiss: () => void;
  /** Distance from the bottom edge. Screens with fixed bottom buttons raise it. */
  bottomOffset?: number;
};

export function Toast({ message, onDismiss, bottomOffset = DEFAULT_BOTTOM_OFFSET }: ToastProps) {
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new message restarts the timer, so it stays on screen for the full duration.
  useEffect(() => {
    const timer = setTimeout(onDismiss, TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [message, onDismiss]);

  return (
    <View style={[styles.toast, { bottom: bottomOffset }]} accessibilityLiveRegion="polite">
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    minHeight: MIN_TOUCH_TARGET,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceInverse,
    justifyContent: 'center',
  },
  message: {
    ...typography.secondary,
    color: colors.textOnInverse,
  },
});
