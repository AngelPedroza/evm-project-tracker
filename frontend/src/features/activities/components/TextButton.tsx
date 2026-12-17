import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type TextButtonProps = {
  label: string;
  onPress: () => void;
};

/** A button that is only its text, centered under the form, for example "Omitir por ahora". */
export function TextButton({ label, onPress }: TextButtonProps) {
  return (
    <Pressable style={styles.button} accessibilityRole="button" onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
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
  label: {
    ...typography.textButton,
    color: colors.text,
  },
});
