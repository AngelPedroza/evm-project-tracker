import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET } from '@/shared/theme/spacing';

const ARROW_FONT_SIZE = 22;

type CalendarArrowProps = {
  /** `‹` or `›`. */
  symbol: string;
  /** Read by screen readers, for example "Mes anterior". */
  label: string;
  isEnabled: boolean;
  onPress: () => void;
};

export function CalendarArrow({ symbol, label, isEnabled, onPress }: CalendarArrowProps) {
  return (
    <Pressable
      style={styles.arrow}
      disabled={!isEnabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !isEnabled }}
    >
      <Text style={[styles.symbol, !isEnabled && styles.disabledSymbol]}>{symbol}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  arrow: {
    width: MIN_TOUCH_TARGET,
    height: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    fontSize: ARROW_FONT_SIZE,
    color: colors.text,
  },
  disabledSymbol: {
    color: colors.textDisabled,
  },
});
