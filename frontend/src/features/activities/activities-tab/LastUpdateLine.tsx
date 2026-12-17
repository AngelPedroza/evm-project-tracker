import { StyleSheet, Text, View } from 'react-native';

import type { DateTime } from '@/shared/api/types';
import { formatPercent } from '@/shared/format/formatPercent';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { ClockIcon } from './ClockIcon';
import { formatDayAndMonth } from './formatDates';
import { formatDaysAgo, isToday } from './formatDaysAgo';

type LastUpdateLineProps = {
  daysSinceProgressUpdate: number;
  progressUpdatedAt: DateTime;
  plannedPercentAtLastUpdate: number;
  plannedPercent: number;
};

/**
 * When the progress was last reported and how far the plan moved since then. Both
 * planned percentages come from the API: this only writes them side by side, and
 * hides the sentence when they read the same once rounded.
 */
export function LastUpdateLine({
  daysSinceProgressUpdate,
  progressUpdatedAt,
  plannedPercentAtLastUpdate,
  plannedPercent,
}: LastUpdateLineProps) {
  const plannedThen = formatPercent(plannedPercentAtLastUpdate);
  const plannedNow = formatPercent(plannedPercent);

  return (
    <View style={styles.container}>
      <View style={styles.updatedRow}>
        <ClockIcon color={colors.text} />
        <Text style={styles.updated}>
          {`Actualizado ${formatDaysAgo(daysSinceProgressUpdate)}`}
          {isToday(daysSinceProgressUpdate) ? null : (
            <Text style={styles.updatedDate}>{`, el ${formatDayAndMonth(progressUpdatedAt)}`}</Text>
          )}
        </Text>
      </View>
      {plannedThen === plannedNow ? null : (
        <Text style={styles.planSince}>
          {`Desde entonces el plan avanzó de ${plannedThen} a ${plannedNow}.`}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xxs,
  },
  updatedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  updated: {
    ...typography.textButton,
    color: colors.text,
  },
  updatedDate: {
    ...typography.secondary,
    color: colors.textSecondary,
  },
  planSince: {
    ...typography.secondary,
    color: colors.textSecondary,
  },
});
