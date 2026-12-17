import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { PlusIcon } from '../components/PlusIcon';

const LABEL = 'Guardar y agregar otra actividad';
const OUTLINE_WIDTH = 1;

type SaveAndAddAnotherButtonProps = {
  onPress: () => void;
  /** True while a save is running. */
  isDisabled: boolean;
};

/** Saves the activity and leaves the form blank for the next one. */
export function SaveAndAddAnotherButton({ onPress, isDisabled }: SaveAndAddAnotherButtonProps) {
  return (
    <Pressable
      style={styles.button}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      onPress={onPress}
    >
      <PlusIcon color={isDisabled ? colors.textDisabled : colors.text} />
      <Text style={[styles.label, isDisabled && styles.disabledLabel]}>{LABEL}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: MIN_TOUCH_TARGET,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xxxl,
    borderWidth: OUTLINE_WIDTH,
    borderColor: colors.borderStrong,
    borderRadius: radius.pill,
  },
  label: {
    ...typography.button,
    color: colors.text,
  },
  disabledLabel: {
    color: colors.textDisabled,
  },
});
