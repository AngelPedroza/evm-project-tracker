import { Pressable, StyleSheet, Text, View } from 'react-native';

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

const ROW_MIN_HEIGHT = 60;
const AGE_FONT_WEIGHT_REGULAR = '400';

type AllActivitiesRowProps = {
  name: string;
  status: Status;
  isStale: boolean;
  daysSinceProgressUpdate: number;
  isSelected: boolean;
  onPress: () => void;
};

export function AllActivitiesRow({
  name,
  status,
  isStale,
  daysSinceProgressUpdate,
  isSelected,
  onPress,
}: AllActivitiesRowProps) {
  const age = formatDaysAgo(daysSinceProgressUpdate);

  return (
    <Pressable
      style={[styles.row, isSelected && styles.selectedRow]}
      accessibilityRole="menuitem"
      accessibilityState={{ selected: isSelected }}
      onPress={onPress}
    >
      <StatusDot tone={healthTone(activityHealth(status))} />
      <View style={styles.texts}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.status} numberOfLines={1}>
          {activityStatusText(status)}
        </Text>
      </View>
      {isStale ? (
        <View style={styles.staleAge}>
          <ClockIcon color={colors.text} />
          <Text style={styles.staleAgeText}>{age}</Text>
        </View>
      ) : (
        <Text style={styles.age}>{age}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: ROW_MIN_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
  },
  selectedRow: {
    backgroundColor: colors.surfaceMuted,
  },
  texts: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    ...typography.button,
    color: colors.text,
  },
  status: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  staleAge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  staleAgeText: {
    ...typography.status,
    color: colors.text,
  },
  age: {
    ...typography.status,
    fontWeight: AGE_FONT_WEIGHT_REGULAR,
    color: colors.textSecondary,
  },
});
