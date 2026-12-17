import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';

import type { DateOnly, Metrics, PercentOfBac, PlannedValuePoint } from '@/shared/api/types';
import { formatMoney } from '@/shared/format/formatMoney';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { describeChart } from './chartDescription';
import { CHART_MARKERS, markerLabelText } from './chartMarkers';
import { CAPTION_GAP, CAPTION_HEIGHT, OVER_TIME_VIEW_HEIGHT } from './overTimeLayout';
import { PlannedValuePlot, Y_AXIS_LABEL_WIDTH } from './PlannedValuePlot';

const BUDGET_PREFIX = 'Presupuesto';
const MISSING_VALUES_SEPARATOR = ' · ';
/** Space to the right of the plot, as in the design. */
const PLOT_RIGHT_INSET = spacing.md;

type PlannedValueChartProps = {
  points: readonly PlannedValuePoint[];
  cutoffDate: DateOnly;
  /** The project's BAC, PV, EV and AC, in money. */
  amounts: Pick<Metrics, 'bac' | 'pv' | 'ev' | 'ac'>;
  /** PV, EV and AC as a percentage of the BAC, as the API returns them. */
  percentOfBac: PercentOfBac;
};

/**
 * "En el tiempo" chart: the planned value accumulated over the whole project, from
 * 0 % to 100 % of its BAC, and the PV, EV and AC of today as labelled points.
 */
export function PlannedValueChart({
  points,
  cutoffDate,
  amounts,
  percentOfBac,
}: PlannedValueChartProps) {
  const [width, setWidth] = useState(0);
  const plotWidth = width - Y_AXIS_LABEL_WIDTH - PLOT_RIGHT_INSET;

  const description = describeChart({
    startDate: points[0].date,
    endDate: points[points.length - 1].date,
    cutoffDate,
    values: CHART_MARKERS.map(({ key, name }) => ({
      name,
      percent: percentOfBac[key],
      amount: amounts[key],
    })),
  });
  const missingValues = CHART_MARKERS.filter(({ key }) => percentOfBac[key] === null)
    .map(({ key, name }) => markerLabelText(name, percentOfBac[key]))
    .join(MISSING_VALUES_SEPARATOR);

  return (
    <View
      style={styles.chart}
      accessible
      accessibilityRole="image"
      accessibilityLabel={description}
      onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)}
    >
      <View style={styles.caption}>
        <Text style={styles.missingValues} numberOfLines={1}>
          {missingValues}
        </Text>
        <Text style={styles.budget}>{`${BUDGET_PREFIX} ${formatMoney(amounts.bac)}`}</Text>
      </View>
      {plotWidth > 0 ? (
        <View style={styles.plot}>
          <PlannedValuePlot
            points={points}
            cutoffDate={cutoffDate}
            plotWidth={plotWidth}
            percentOfBac={percentOfBac}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  chart: {
    height: OVER_TIME_VIEW_HEIGHT,
    /** The chart's drawing reaches past the top of the view; it must not cover the controls above. */
    overflow: 'hidden',
  },
  caption: {
    height: CAPTION_HEIGHT,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingLeft: Y_AXIS_LABEL_WIDTH,
    paddingRight: PLOT_RIGHT_INSET,
  },
  missingValues: {
    ...typography.caption,
    flexShrink: 1,
    color: colors.text,
  },
  budget: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  plot: {
    marginTop: CAPTION_GAP,
  },
});
