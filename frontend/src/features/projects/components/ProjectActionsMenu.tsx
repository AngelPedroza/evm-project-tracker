import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { TOP_BAR_MIN_HEIGHT } from './topBarStyles';

const DELETE_PROJECT_LABEL = 'Eliminar proyecto';
const CLOSE_MENU_LABEL = 'Cerrar el menú';
const MENU_MIN_WIDTH = 220;
/** The menu opens just under the "Más acciones" button, overlapping the bar a little. */
const MENU_TOP = TOP_BAR_MIN_HEIGHT - spacing.xs;
const MENU_SHADOW = '0px 4px 16px rgba(0, 0, 0, 0.24)';

type ProjectActionsMenuProps = {
  onDelete: () => void;
  onClose: () => void;
};

/**
 * The menu of "Más acciones". It covers the screen without dimming it: a touch outside the
 * menu, also on "Más acciones" again, closes it.
 */
export function ProjectActionsMenu({ onDelete, onClose }: ProjectActionsMenuProps) {
  return (
    <View style={StyleSheet.absoluteFill} accessibilityViewIsModal>
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel={CLOSE_MENU_LABEL}
      />
      <View style={styles.menu} accessibilityRole="menu">
        <Pressable style={styles.item} onPress={onDelete} accessibilityRole="menuitem">
          <Text style={styles.deleteLabel}>{DELETE_PROJECT_LABEL}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    position: 'absolute',
    top: MENU_TOP,
    right: spacing.md,
    minWidth: MENU_MIN_WIDTH,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.background,
    boxShadow: MENU_SHADOW,
  },
  item: {
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
  },
  deleteLabel: {
    ...typography.body,
    color: colors.danger,
  },
});
