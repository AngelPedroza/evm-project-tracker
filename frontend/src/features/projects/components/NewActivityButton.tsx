import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import type { Id } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { PlusIcon } from '@/shared/ui/PlusIcon';

const BUTTON_LABEL = 'Actividad';
const ACCESSIBILITY_LABEL = 'Nueva actividad';
const NEW_ACTIVITY_ROUTE = '/projects/[projectId]/new-activity';
const BUTTON_HEIGHT = 36;
/** The button is shorter than a finger: the touch area reaches the minimum around it. */
const HIT_SLOP = (MIN_TOUCH_TARGET - BUTTON_HEIGHT) / 2;

type NewActivityButtonProps = {
  projectId: Id;
};

/** Black button at the right of the project tabs: the one way to start a new activity. */
export function NewActivityButton({ projectId }: NewActivityButtonProps) {
  const router = useRouter();

  return (
    <Pressable
      style={styles.button}
      accessibilityRole="button"
      accessibilityLabel={ACCESSIBILITY_LABEL}
      hitSlop={HIT_SLOP}
      onPress={() => router.push({ pathname: NEW_ACTIVITY_ROUTE, params: { projectId } })}
    >
      <PlusIcon color={colors.textOnInverse} />
      <Text style={styles.label}>{BUTTON_LABEL}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: BUTTON_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceInverse,
  },
  label: {
    ...typography.button,
    color: colors.textOnInverse,
  },
});
