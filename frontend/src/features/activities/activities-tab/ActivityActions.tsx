import { Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const UPDATE_PROGRESS_LABEL = 'Actualizar avance';
const EDIT_LABEL = 'Editar';
const OUTLINE_WIDTH = 1;
const SAFE_AREA_EDGES = ['bottom'] as const;

type ActivityActionsProps = {
  onUpdateProgress: () => void;
  onEdit: () => void;
};

/** The two buttons fixed at the bottom of the tab. They never move with the content. */
export function ActivityActions({ onUpdateProgress, onEdit }: ActivityActionsProps) {
  return (
    <SafeAreaView edges={SAFE_AREA_EDGES} style={styles.actions}>
      <Pressable
        style={[styles.button, styles.primaryButton]}
        accessibilityRole="button"
        onPress={onUpdateProgress}
      >
        <Text style={[styles.label, styles.primaryLabel]}>{UPDATE_PROGRESS_LABEL}</Text>
      </Pressable>
      <Pressable
        style={[styles.button, styles.secondaryButton]}
        accessibilityRole="button"
        onPress={onEdit}
      >
        <Text style={styles.label}>{EDIT_LABEL}</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.background,
  },
  button: {
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: colors.surfaceInverse,
  },
  secondaryButton: {
    paddingHorizontal: spacing.xxxl,
    borderWidth: OUTLINE_WIDTH,
    borderColor: colors.borderStrong,
  },
  label: {
    ...typography.button,
    color: colors.text,
  },
  primaryLabel: {
    color: colors.textOnInverse,
  },
});
