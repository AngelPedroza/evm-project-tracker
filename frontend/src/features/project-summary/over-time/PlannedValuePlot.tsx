import { StyleSheet } from 'react-native';
import type { RulesConfig } from 'react-native-gifted-charts';
import { LineChart } from 'react-native-gifted-charts';

import type { DateOnly, PercentOfBac, PlannedValuePoint } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { buildCurveData } from './curveData';
import { buildMarkerLines } from './markerLines';
import { AXIS_MAX_PERCENT } from './markerLayout';
import { AXIS_LABEL_HEIGHT, CHART_OVERFLOW_TOP, PLOT_HEIGHT } from './overTimeLayout';
import { findCutoffIndex } from './timeAxis';

/** Width of the y-axis labels, to the left of the plot. */
export const Y_AXIS_LABEL_WIDTH = 40;

const AXIS_SECTIONS = 4;
const AXIS_STEP_PERCENT = AXIS_MAX_PERCENT / AXIS_SECTIONS;
const PERCENT_SUFFIX = '%';
const NO_SPACING = 0;
const NO_AXIS_LINE = 0;
const HAIRLINE = 1;
const CURVE_THICKNESS = 2;
const BUDGET_LINE_DASH_WIDTH = 4;
const BUDGET_LINE_DASH_GAP = 3;

const GRID_RULE: RulesConfig = {
  rulesColor: colors.border,
  rulesThickness: HAIRLINE,
  rulesType: 'solid',
};
const BUDGET_RULE: RulesConfig = {
  rulesColor: colors.textSecondary,
  rulesThickness: HAIRLINE,
  rulesType: 'dashed',
  dashWidth: BUDGET_LINE_DASH_WIDTH,
  dashGap: BUDGET_LINE_DASH_GAP,
};
/** From the 25 % line up to the 100 % line, which is the budget. The 0 % line is the x axis. */
const RULES_FROM_BOTTOM = [GRID_RULE, GRID_RULE, GRID_RULE, BUDGET_RULE];

/**
 * react-native-gifted-charts draws the line of a point twice: in the plot, with the
 * point's settings, and behind the chart, with the chart-wide settings and a height
 * that ignores the space above the plot. Only the first one is wanted.
 */
const HIDDEN_LINE_COLOR = 'transparent';

type PlannedValuePlotProps = {
  points: readonly PlannedValuePoint[];
  cutoffDate: DateOnly;
  plotWidth: number;
  /** PV, EV and AC as a percentage of the BAC, as the API returns them. */
  percentOfBac: PercentOfBac;
};

/**
 * The line of the planned value over the whole project, with the PV, EV and AC
 * of the cutoff date as points on the cutoff line. A value the API did not
 * return has no point.
 */
export function PlannedValuePlot({
  points,
  cutoffDate,
  plotWidth,
  percentOfBac,
}: PlannedValuePlotProps) {
  const pointSpacing = plotWidth / Math.max(points.length - 1, 1);
  const cutoffIndex = findCutoffIndex(points, cutoffDate);
  const markerLines = buildMarkerLines({
    points,
    cutoffIndex,
    pointSpacing,
    plotWidth,
    percentOfBac,
  });

  return (
    <LineChart
      data={buildCurveData(points, cutoffIndex, pointSpacing)}
      {...markerLines}
      color1={colors.chartPlannedValue}
      thickness1={CURVE_THICKNESS}
      hideDataPoints1
      width={plotWidth}
      height={PLOT_HEIGHT}
      overflowTop={CHART_OVERFLOW_TOP}
      spacing={pointSpacing}
      initialSpacing={NO_SPACING}
      endSpacing={NO_SPACING}
      maxValue={AXIS_MAX_PERCENT}
      noOfSections={AXIS_SECTIONS}
      stepValue={AXIS_STEP_PERCENT}
      yAxisLabelSuffix={PERCENT_SUFFIX}
      yAxisLabelWidth={Y_AXIS_LABEL_WIDTH}
      yAxisTextStyle={styles.axisText}
      yAxisLabelContainerStyle={styles.yAxisLabel}
      yAxisThickness={NO_AXIS_LINE}
      yAxisExtraHeight={NO_SPACING}
      xAxisThickness={HAIRLINE}
      xAxisColor={colors.border}
      xAxisLabelsHeight={AXIS_LABEL_HEIGHT}
      rulesConfigArray={RULES_FROM_BOTTOM}
      verticalLinesColor={HIDDEN_LINE_COLOR}
      disableScroll
    />
  );
}

const styles = StyleSheet.create({
  axisText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  yAxisLabel: {
    justifyContent: 'flex-end',
    paddingRight: spacing.sm,
  },
});
