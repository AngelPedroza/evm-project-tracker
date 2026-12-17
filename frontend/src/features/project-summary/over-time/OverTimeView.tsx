import { StyleSheet, View } from 'react-native';

import type { Id, PlannedValueCurve } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { radius } from '@/shared/theme/spacing';

import type { SummaryViewProps } from '../summaryViews';
import { CHART_TITLE } from './chartDescription';
import { ChartLoadError } from './ChartLoadError';
import { OVER_TIME_VIEW_HEIGHT } from './overTimeLayout';
import { PlannedValueChart } from './PlannedValueChart';
import { usePlannedValueCurve } from './usePlannedValueCurve';

type OverTimeViewProps = SummaryViewProps & {
  /** Reads the curve. The app leaves it out and reads from the API; tests pass a fake. */
  fetchPlannedValueCurve?: (projectId: Id) => Promise<PlannedValueCurve>;
};

/**
 * "En el tiempo" view of the summary. It reads the planned value curve itself;
 * while it loads or when it fails, only this view's area changes.
 */
export function OverTimeView({ project, fetchPlannedValueCurve }: OverTimeViewProps) {
  const { data: curve, error, reload } = usePlannedValueCurve(project.id, fetchPlannedValueCurve);

  if (curve === null && error) {
    return <ChartLoadError onRetry={reload} />;
  }
  if (curve === null || curve.points.length === 0) {
    return (
      <View
        style={styles.pending}
        accessible
        accessibilityLabel={CHART_TITLE}
        accessibilityState={{ busy: curve === null }}
      />
    );
  }

  return (
    <PlannedValueChart
      points={curve.points}
      cutoffDate={project.cutoffDate}
      amounts={project.metrics}
      percentOfBac={project.percentOfBac}
    />
  );
}

const styles = StyleSheet.create({
  pending: {
    height: OVER_TIME_VIEW_HEIGHT,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceSubtle,
  },
});
