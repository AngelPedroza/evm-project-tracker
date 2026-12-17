import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const CLOSE_LABEL = 'Cancelar';
const BAR_MIN_HEIGHT = 56;
const ACTION_MIN_HEIGHT = 36;
const ACTION_RADIUS = ACTION_MIN_HEIGHT / 2;
/** Grows the 36 px action to the 48 px touch target without changing how it looks. */
const ACTION_HIT_SLOP = (MIN_TOUCH_TARGET - ACTION_MIN_HEIGHT) / 2;
const ICON_SIZE = 24;
const ICON_VIEW_BOX = '0 0 24 24';
const ICON_STROKE_WIDTH = 2;
const ICON_NO_FILL = 'none';
const ICON_LINE_CAP = 'round';
const CLOSE_ICON_PATH = 'M6 6l12 12M18 6L6 18';

export type FormBarAction = {
  label: string;
  onPress: () => void;
  isDisabled: boolean;
};

type FormBarProps = {
  title: string;
  onClose: () => void;
  /** The pill on the right, for example "Crear". Screens without a form leave it out. */
  action?: FormBarAction;
};

/** The top bar of a form: X to close, the title and the button that saves. */
export function FormBar({ title, onClose, action }: FormBarProps) {
  return (
    <View style={styles.bar}>
      <Pressable
        style={styles.icon}
        accessibilityRole="button"
        accessibilityLabel={CLOSE_LABEL}
        onPress={onClose}
      >
        <Svg
          width={ICON_SIZE}
          height={ICON_SIZE}
          viewBox={ICON_VIEW_BOX}
          fill={ICON_NO_FILL}
          stroke={colors.text}
          strokeWidth={ICON_STROKE_WIDTH}
          strokeLinecap={ICON_LINE_CAP}
        >
          <Path d={CLOSE_ICON_PATH} />
        </Svg>
      </Pressable>
      <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
        {title}
      </Text>
      {action ? (
        <Pressable
          style={[styles.action, action.isDisabled && styles.disabledAction]}
          accessibilityRole="button"
          accessibilityState={{ disabled: action.isDisabled }}
          disabled={action.isDisabled}
          hitSlop={{ top: ACTION_HIT_SLOP, bottom: ACTION_HIT_SLOP }}
          onPress={action.onPress}
        >
          <Text style={styles.actionLabel}>{action.label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: BAR_MIN_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.xs,
    backgroundColor: colors.background,
  },
  icon: {
    width: MIN_TOUCH_TARGET,
    height: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.barTitle,
    flex: 1,
    paddingHorizontal: spacing.xs,
    color: colors.text,
  },
  action: {
    minHeight: ACTION_MIN_HEIGHT,
    marginRight: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: ACTION_RADIUS,
    backgroundColor: colors.surfaceInverse,
  },
  disabledAction: {
    backgroundColor: colors.textDisabled,
  },
  actionLabel: {
    ...typography.textButton,
    color: colors.textOnInverse,
  },
});
