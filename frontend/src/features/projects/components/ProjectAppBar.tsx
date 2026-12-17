import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { BackIcon } from './BackIcon';
import { IconButton } from './IconButton';
import { MoreIcon } from './MoreIcon';
import { topBarStyles } from './topBarStyles';

const BACK_LABEL = 'Volver';
const EDIT_LABEL = 'Editar';
const MORE_ACTIONS_LABEL = 'Más acciones';

type ProjectActions = {
  onEdit: () => void;
  onMoreActions: () => void;
};

type ProjectAppBarProps = {
  title: string;
  onBack: () => void;
  /** Left out while the project is loading or could not be read: the bar shows only back and the title. */
  actions?: ProjectActions;
};

/** The bar above the "Resumen" and "Actividades" tabs: back to the list, the project and its actions. */
export function ProjectAppBar({ title, onBack, actions }: ProjectAppBarProps) {
  return (
    <View style={topBarStyles.bar}>
      <IconButton label={BACK_LABEL} onPress={onBack}>
        <BackIcon />
      </IconButton>
      <Text style={topBarStyles.title} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
      {actions ? (
        <>
          <Pressable style={styles.textButton} onPress={actions.onEdit} accessibilityRole="button">
            <Text style={styles.textButtonLabel}>{EDIT_LABEL}</Text>
          </Pressable>
          <IconButton label={MORE_ACTIONS_LABEL} onPress={actions.onMoreActions}>
            <MoreIcon />
          </IconButton>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  textButton: {
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textButtonLabel: {
    ...typography.textButton,
    color: colors.text,
  },
});
