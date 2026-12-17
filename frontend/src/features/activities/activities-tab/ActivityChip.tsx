import type { LayoutChangeEvent } from 'react-native';
import { Pressable, StyleSheet, Text } from 'react-native';

import type { Status } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { StatusMark } from '@/shared/ui/StatusMark';

import { activityHealth } from './activityHealth';
import { activityStatusText } from './activityStatusText';
import { healthTone } from './healthTone';

export const CHIP_HEIGHT = 36;
/** Grows a 36 px chip to a 48 px touch target. */
export const CHIP_TOUCH_SLOP = { top: 6, bottom: 6 };

type ActivityChipProps = {
  name: string;
  status: Status;
  isSelected: boolean;
  onPress: () => void;
  onLayout: (event: LayoutChangeEvent) => void;
};

export function ActivityChip({ name, status, isSelected, onPress, onLayout }: ActivityChipProps) {
  const textColor = isSelected ? colors.textOnInverse : colors.text;

  return (
    <Pressable
      style={[styles.chip, isSelected && styles.selectedChip]}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={`${name}. ${activityStatusText(status)}`}
      hitSlop={CHIP_TOUCH_SLOP}
      onPress={onPress}
      onLayout={onLayout}
    >
      <StatusMark tone={healthTone(activityHealth(status))} />
      <Text style={[styles.name, { color: textColor }]}>{name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: CHIP_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  selectedChip: {
    backgroundColor: colors.surfaceInverse,
  },
  name: {
    ...typography.textButton,
  },
});
