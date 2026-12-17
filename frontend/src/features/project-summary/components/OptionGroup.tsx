import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { Pressable, Text, View } from 'react-native';

import { MIN_TOUCH_TARGET } from '@/shared/theme/spacing';

/** Height of an option. Its touch area grows to the minimum touch target. */
export const OPTION_MIN_HEIGHT = 32;
const OPTION_VERTICAL_HIT_SLOP = (MIN_TOUCH_TARGET - OPTION_MIN_HEIGHT) / 2;
const OPTION_HIT_SLOP = { top: OPTION_VERTICAL_HIT_SLOP, bottom: OPTION_VERTICAL_HIT_SLOP };

export type GroupOption = {
  key: string;
  label: string;
};

/** How a group draws itself, its options and the selected one. */
export type OptionGroupAppearance = {
  group: StyleProp<ViewStyle>;
  option: StyleProp<ViewStyle>;
  selectedOption: StyleProp<ViewStyle>;
  label: StyleProp<TextStyle>;
  selectedLabel: StyleProp<TextStyle>;
};

type OptionGroupProps = {
  options: readonly GroupOption[];
  selectedKey: string;
  onSelect: (key: string) => void;
  appearance: OptionGroupAppearance;
  accessibilityLabel?: string;
};

/**
 * A row of buttons with one of them selected. The view selector and the column switcher of
 * the table use it, each with its own appearance.
 */
export function OptionGroup({
  options,
  selectedKey,
  onSelect,
  appearance,
  accessibilityLabel,
}: OptionGroupProps) {
  return (
    <View style={appearance.group} accessibilityLabel={accessibilityLabel}>
      {options.map(({ key, label }) => {
        const isSelected = key === selectedKey;

        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            hitSlop={OPTION_HIT_SLOP}
            onPress={() => onSelect(key)}
            style={[appearance.option, isSelected && appearance.selectedOption]}
          >
            <Text style={[appearance.label, isSelected && appearance.selectedLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
