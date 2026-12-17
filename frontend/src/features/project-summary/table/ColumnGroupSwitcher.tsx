import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const SWITCHER_LABEL = 'Columnas de la tabla';

const SEGMENT_MIN_HEIGHT = 32;
const SEGMENT_BORDER_WIDTH = 1;
const SEGMENT_VERTICAL_HIT_SLOP = (MIN_TOUCH_TARGET - SEGMENT_MIN_HEIGHT) / 2;
const SEGMENT_HIT_SLOP = { top: SEGMENT_VERTICAL_HIT_SLOP, bottom: SEGMENT_VERTICAL_HIT_SLOP };

type ColumnGroupOption = {
  key: string;
  label: string;
};

type ColumnGroupSwitcherProps = {
  groups: readonly ColumnGroupOption[];
  selectedKey: string;
  onSelect: (key: string) => void;
};

/** Segmented control that picks which group of four columns the table shows. */
export function ColumnGroupSwitcher({ groups, selectedKey, onSelect }: ColumnGroupSwitcherProps) {
  return (
    <View style={styles.switcher} accessibilityLabel={SWITCHER_LABEL}>
      {groups.map(({ key, label }) => {
        const isSelected = key === selectedKey;

        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            hitSlop={SEGMENT_HIT_SLOP}
            onPress={() => onSelect(key)}
            style={[styles.segment, isSelected && styles.selectedSegment]}
          >
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  switcher: {
    flexDirection: 'row',
    gap: spacing.xxs,
    padding: spacing.xxs,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  segment: {
    flex: 1,
    minHeight: SEGMENT_MIN_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    borderWidth: SEGMENT_BORDER_WIDTH,
    borderColor: colors.transparent,
  },
  selectedSegment: {
    backgroundColor: colors.background,
    borderColor: colors.borderStrong,
  },
  label: {
    ...typography.status,
    color: colors.textSecondary,
  },
  selectedLabel: {
    color: colors.text,
  },
});
