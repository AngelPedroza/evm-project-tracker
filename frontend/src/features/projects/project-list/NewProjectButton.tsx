import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { PlusIcon } from '@/shared/ui/PlusIcon';

const NEW_PROJECT_LABEL = 'Nuevo proyecto';

export const NEW_PROJECT_BUTTON_HEIGHT = 56;
/** Distance from the bottom of the list. A notice shown there uses the same one. */
export const NEW_PROJECT_BUTTON_BOTTOM = spacing.xl;
/** Over a one-line notice, which takes the button's place while it shows, as in the design. */
const RAISED_BOTTOM = NEW_PROJECT_BUTTON_BOTTOM + MIN_TOUCH_TARGET + spacing.xl;

const ICON_LABEL_GAP = 10;
const BUTTON_SHADOW = '0px 2px 6px rgba(0, 0, 0, 0.2)';

type NewProjectButtonProps = {
  onPress: () => void;
  /** True while a notice shows at the bottom of the list: the button moves up over it. */
  isRaised: boolean;
};

/** Floating button at the bottom right of the project list. */
export function NewProjectButton({ onPress, isRaised }: NewProjectButtonProps) {
  return (
    <Pressable
      style={[styles.button, isRaised && styles.raisedButton]}
      accessibilityRole="button"
      onPress={onPress}
    >
      <PlusIcon color={colors.textOnInverse} />
      <Text style={styles.label}>{NEW_PROJECT_LABEL}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: spacing.xl,
    bottom: NEW_PROJECT_BUTTON_BOTTOM,
    minHeight: NEW_PROJECT_BUTTON_HEIGHT,
    paddingHorizontal: spacing.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: ICON_LABEL_GAP,
    borderRadius: NEW_PROJECT_BUTTON_HEIGHT / 2,
    backgroundColor: colors.surfaceInverse,
    boxShadow: BUTTON_SHADOW,
  },
  raisedButton: {
    bottom: RAISED_BOTTOM,
  },
  label: {
    ...typography.button,
    color: colors.textOnInverse,
  },
});
