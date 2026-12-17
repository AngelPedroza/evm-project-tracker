import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';

import type { Status } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { activityHealth } from './activityHealth';
import { activityStatusText } from './activityStatusText';
import { ClockIcon } from './ClockIcon';
import { formatDaysAgo } from './formatDaysAgo';
import { StatusDot } from './StatusDot';
import { healthTone } from './statusTone';

export const CHIP_HEIGHT = 36;
/** Grows a 36 px chip to a 48 px touch target. */
export const CHIP_TOUCH_SLOP = { top: 6, bottom: 6 };

type ActivityChipProps = {
  name: string;
  status: Status;
  isStale: boolean;
  daysSinceProgressUpdate: number;
  isSelected: boolean;
  onPress: () => void;
  onLayout: (event: LayoutChangeEvent) => void;
};

export function ActivityChip({
  name,
  status,
  isStale,
  daysSinceProgressUpdate,
  isSelected,
  onPress,
  onLayout,
}: ActivityChipProps) {
  const textColor = isSelected ? colors.textOnInverse : colors.text;
  const staleDescription = isStale ? `. Sin actualizar ${formatDaysAgo(daysSinceProgressUpdate)}` : '';

  return (
    <Pressable
      style={[styles.chip, isSelected && styles.selectedChip]}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={`${name}. ${activityStatusText(status)}${staleDescription}`}
      hitSlop={CHIP_TOUCH_SLOP}
      onPress={onPress}
      onLayout={onLayout}
    >
      <StatusDot tone={healthTone(activityHealth(status))} />
      <Text style={[styles.name, { color: textColor }]}>{name}</Text>
      {isStale ? (
        <View style={styles.staleMark}>
          <ClockIcon color={textColor} />
          <Text style={[styles.staleDays, { color: textColor }]}>
            {`${daysSinceProgressUpdate} d`}
          </Text>
        </View>
      ) : null}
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
  staleMark: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  staleDays: {
    ...typography.status,
  },
});
