import { StyleSheet, Text, View } from 'react-native';

import type { Activity } from '@/shared/api/types';
import { formatMoney } from '@/shared/format/formatMoney';
import { formatPercent } from '@/shared/format/formatPercent';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { ActivityIndicators } from './ActivityIndicators';
import { ActivityProgressBars } from './ActivityProgressBars';
import { ActivityStatusLine } from './ActivityStatusLine';
import { FigureCell } from './FigureCell';
import { formatDateOnly } from './formatDates';
import { LastUpdateLine } from './LastUpdateLine';
import { notAvailableNote } from './notAvailableNote';

const BUDGET_LABEL = 'Presupuesto';
const SPENT_LABEL = 'Gastado';
const COMPLETED_LABEL = 'Completado';

type ActivityDetailProps = {
  activity: Activity;
};

/** Everything about the chosen activity, as the API returns it. Nothing here is calculated. */
export function ActivityDetail({ activity }: ActivityDetailProps) {
  const { metrics } = activity;
  const note = notAvailableNote(metrics);

  return (
    <View style={styles.detail}>
      <View style={styles.heading}>
        <ActivityStatusLine status={activity.status} />
        <Text style={styles.dates}>
          {`Del ${formatDateOnly(activity.startDate)} al ${formatDateOnly(activity.endDate)}`}
        </Text>
      </View>
      <View style={styles.figures}>
        <FigureCell label={BUDGET_LABEL} value={formatMoney(activity.bac)} />
        <FigureCell label={SPENT_LABEL} value={formatMoney(activity.actualCost)} />
        <FigureCell label={COMPLETED_LABEL} value={formatPercent(activity.percentComplete)} />
      </View>
      <LastUpdateLine
        daysSinceProgressUpdate={activity.daysSinceProgressUpdate}
        progressUpdatedAt={activity.progressUpdatedAt}
        plannedPercentAtLastUpdate={activity.plannedPercentAtLastUpdate}
        plannedPercent={activity.plannedPercent}
      />
      <ActivityProgressBars
        percentOfBac={activity.percentOfBac}
        plannedValue={metrics.pv}
        earnedValue={metrics.ev}
        actualCost={activity.actualCost}
      />
      <ActivityIndicators metrics={metrics} status={activity.status} />
      {note === null ? null : <Text style={styles.note}>{note}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  detail: {
    gap: spacing.xl,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  heading: {
    gap: spacing.xs,
  },
  dates: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  figures: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  note: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
