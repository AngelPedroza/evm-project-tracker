import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const CHIP_MIN_HEIGHT = 32;
const CHIP_VERTICAL_HIT_SLOP = (MIN_TOUCH_TARGET - CHIP_MIN_HEIGHT) / 2;
const CHIP_HIT_SLOP = { top: CHIP_VERTICAL_HIT_SLOP, bottom: CHIP_VERTICAL_HIT_SLOP };

type ViewOption = {
  key: string;
  label: string;
};

type ViewSelectorProps = {
  options: readonly ViewOption[];
  selectedKey: string;
  onSelect: (key: string) => void;
};

export function ViewSelector({ options, selectedKey, onSelect }: ViewSelectorProps) {
  return (
    <View style={styles.selector}>
      {options.map(({ key, label }) => {
        const isSelected = key === selectedKey;

        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            hitSlop={CHIP_HIT_SLOP}
            onPress={() => onSelect(key)}
            style={[styles.chip, isSelected && styles.selectedChip]}
          >
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  selector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  chip: {
    minHeight: CHIP_MIN_HEIGHT,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  selectedChip: {
    backgroundColor: colors.surfaceInverse,
  },
  label: {
    ...typography.textButton,
    color: colors.text,
  },
  selectedLabel: {
    color: colors.textOnInverse,
  },
});
