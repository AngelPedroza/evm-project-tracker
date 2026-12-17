import { Pressable, type StyleProp, StyleSheet, Text, type ViewStyle } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const COMPACT_HEIGHT = 36;
/** Grows the 36 px pill to the 48 px touch target without changing how it looks. */
const COMPACT_HIT_SLOP = (MIN_TOUCH_TARGET - COMPACT_HEIGHT) / 2;
const OUTLINE_BORDER_WIDTH = 1;

/** Filled is black with white text, for the main action. Outline has a grey border. */
export type PillButtonVariant = 'filled' | 'outline';

/** Regular is 48 px high. Compact is the 36 px pill of a top bar. */
type PillButtonSize = 'regular' | 'compact';

type PillButtonProps = {
  label: string;
  onPress: () => void;
  variant: PillButtonVariant;
  size?: PillButtonSize;
  isDisabled?: boolean;
  /** Only to place it, for example its margins. */
  style?: StyleProp<ViewStyle>;
};

/** A rounded button with a text label. */
export function PillButton({
  label,
  onPress,
  variant,
  size = 'regular',
  isDisabled = false,
  style,
}: PillButtonProps) {
  const isFilled = variant === 'filled';
  const isCompact = size === 'compact';

  return (
    <Pressable
      style={[
        styles.pill,
        isCompact ? styles.compactPill : styles.regularPill,
        isFilled ? styles.filledPill : styles.outlinePill,
        isDisabled && styles.disabledPill,
        style,
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      hitSlop={isCompact ? { top: COMPACT_HIT_SLOP, bottom: COMPACT_HIT_SLOP } : undefined}
      onPress={onPress}
    >
      <Text
        style={[
          isCompact ? styles.compactLabel : styles.regularLabel,
          isFilled ? styles.filledLabel : styles.outlineLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  regularPill: {
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: spacing.xxxl,
    borderRadius: radius.pill,
  },
  compactPill: {
    minHeight: COMPACT_HEIGHT,
    paddingHorizontal: spacing.xl,
    borderRadius: COMPACT_HEIGHT / 2,
  },
  filledPill: {
    backgroundColor: colors.surfaceInverse,
  },
  outlinePill: {
    borderWidth: OUTLINE_BORDER_WIDTH,
    borderColor: colors.borderStrong,
  },
  disabledPill: {
    backgroundColor: colors.textDisabled,
  },
  regularLabel: {
    ...typography.button,
  },
  compactLabel: {
    ...typography.textButton,
  },
  filledLabel: {
    color: colors.textOnInverse,
  },
  outlineLabel: {
    color: colors.text,
  },
});
