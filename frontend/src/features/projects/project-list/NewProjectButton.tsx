import { Pressable, StyleSheet, Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const NEW_PROJECT_LABEL = 'Nuevo proyecto';

export const NEW_PROJECT_BUTTON_HEIGHT = 56;

const ICON_SIZE = 20;
const ICON_VIEW_BOX = '0 0 20 20';
const ICON_STROKE_WIDTH = 2;
const PLUS_PATH = 'M10 3v14M3 10h14';
const ICON_LABEL_GAP = 10;
const BUTTON_SHADOW = '0px 2px 6px rgba(0, 0, 0, 0.2)';

type NewProjectButtonProps = {
  onPress: () => void;
};

/** Floating button at the bottom right of the project list. */
export function NewProjectButton({ onPress }: NewProjectButtonProps) {
  return (
    <Pressable style={styles.button} accessibilityRole="button" onPress={onPress}>
      <Svg
        width={ICON_SIZE}
        height={ICON_SIZE}
        viewBox={ICON_VIEW_BOX}
        fill="none"
        stroke={colors.textOnInverse}
        strokeWidth={ICON_STROKE_WIDTH}
        strokeLinecap="round"
      >
        <Path d={PLUS_PATH} />
      </Svg>
      <Text style={styles.label}>{NEW_PROJECT_LABEL}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
    minHeight: NEW_PROJECT_BUTTON_HEIGHT,
    paddingHorizontal: spacing.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: ICON_LABEL_GAP,
    borderRadius: NEW_PROJECT_BUTTON_HEIGHT / 2,
    backgroundColor: colors.surfaceInverse,
    boxShadow: BUTTON_SHADOW,
  },
  label: {
    ...typography.button,
    color: colors.textOnInverse,
  },
});
