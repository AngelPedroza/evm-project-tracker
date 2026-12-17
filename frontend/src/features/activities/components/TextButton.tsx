import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type TextButtonProps = {
  label: string;
  onPress: () => void;
  /** `danger` is red, for an action that cannot be undone, like "Eliminar actividad". */
  tone?: 'default' | 'danger';
  /** `start` lines the text up with the fields above it. */
  align?: 'center' | 'start';
  isDisabled?: boolean;
};

/** A button that is only its text, under the form, for example "Omitir por ahora". */
export function TextButton({
  label,
  onPress,
  tone = 'default',
  align = 'center',
  isDisabled = false,
}: TextButtonProps) {
  return (
    <Pressable
      style={[styles.button, align === 'start' && styles.startAligned]}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      onPress={onPress}
    >
      <Text
        style={[
          styles.label,
          tone === 'danger' && styles.dangerLabel,
          isDisabled && styles.disabledLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startAligned: {
    alignSelf: 'flex-start',
    paddingHorizontal: 0,
  },
  label: {
    ...typography.textButton,
    color: colors.text,
  },
  dangerLabel: {
    color: colors.danger,
  },
  disabledLabel: {
    color: colors.textDisabled,
  },
});
