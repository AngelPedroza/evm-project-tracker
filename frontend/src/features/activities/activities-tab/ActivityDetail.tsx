import { StyleSheet, Text, View } from 'react-native';

import type { Activity } from '@/shared/api/types';
import { formatMoney } from '@/shared/format/formatMoney';
import { formatPercent } from '@/shared/format/formatPercent';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { ActivityProgressBars } from './ActivityProgressBars';
import { ActivityStatusLine } from './ActivityStatusLine';
import { FigureCell } from './FigureCell';
import { formatDateOnly } from './formatDates';
import { IndexGauge } from './IndexGauge';
import { LastUpdateLine } from './LastUpdateLine';
import { notAvailableNote } from './notAvailableNote';

const BUDGET_LABEL = 'Presupuesto';
const SPENT_LABEL = 'Gastado';
const COMPLETED_LABEL = 'Completado';
const COST_TITLE = 'Costo';
const SCHEDULE_TITLE = 'Cronograma';
const CPI_CODE = 'CPI';
const SPI_CODE = 'SPI';
const EAC_LABEL = 'EAC';
const VAC_LABEL = 'VAC';
const CV_LABEL = 'CV';
const SV_LABEL = 'SV';
const SIGNED = { showPositiveSign: true } as const;
const SECTION_RULE_WIDTH = 1;

type ActivityDetailProps = {
  activity: Activity;
};

function isNegative(value: number | null): boolean {
  return value !== null && value < 0;
}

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
        plannedPercent={activity.plannedPercent}
        percentComplete={activity.percentComplete}
        plannedValue={metrics.pv}
        earnedValue={metrics.ev}
      />
      <View style={[styles.section, styles.indexes]}>
        <IndexGauge
          title={COST_TITLE}
          code={CPI_CODE}
          value={metrics.cpi}
          status={activity.status.cost}
        />
        <IndexGauge
          title={SCHEDULE_TITLE}
          code={SPI_CODE}
          value={metrics.spi}
          status={activity.status.schedule}
        />
      </View>
      <View style={[styles.section, styles.variances]}>
        <FigureCell label={EAC_LABEL} value={formatMoney(metrics.eac)} />
        <FigureCell
          label={VAC_LABEL}
          value={formatMoney(metrics.vac, SIGNED)}
          isNegative={isNegative(metrics.vac)}
        />
        <FigureCell
          label={CV_LABEL}
          value={formatMoney(metrics.cv, SIGNED)}
          isNegative={isNegative(metrics.cv)}
        />
        <FigureCell
          label={SV_LABEL}
          value={formatMoney(metrics.sv, SIGNED)}
          isNegative={isNegative(metrics.sv)}
        />
      </View>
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
  section: {
    flexDirection: 'row',
    paddingTop: spacing.lg,
    borderTopWidth: SECTION_RULE_WIDTH,
    borderTopColor: colors.border,
  },
  indexes: {
    gap: spacing.lg,
  },
  variances: {
    gap: spacing.md,
  },
  note: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
