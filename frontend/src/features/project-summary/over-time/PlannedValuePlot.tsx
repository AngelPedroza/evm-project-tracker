import { StyleSheet } from 'react-native';
import type { lineDataItem, RulesConfig } from 'react-native-gifted-charts';
import { LineChart } from 'react-native-gifted-charts';

import type { DateOnly, PercentOfBac, PlannedValuePoint } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { AxisLabel } from './AxisLabel';
import type { ChartMarker } from './chartMarkers';
import { CHART_MARKERS, markerLabelText } from './chartMarkers';
import { MARKER_DOT_SIZE, MarkerDot } from './MarkerDot';
import { MarkerLabel } from './MarkerLabel';
import type { MarkerLabelPosition } from './markerLayout';
import {
  AXIS_MAX_PERCENT,
  clampToAxis,
  layoutMarkerLabels,
  MARKER_LABEL_HEIGHT,
  MARKER_LABEL_WIDTH,
  plotY,
  toLabelShift,
} from './markerLayout';
import { CAPTION_GAP, CAPTION_HEIGHT, OVER_TIME_VIEW_HEIGHT } from './overTimeLayout';
import { findCutoffIndex, pickAxisLabels } from './timeAxis';

/** Width of the y-axis labels, to the left of the plot. */
export const Y_AXIS_LABEL_WIDTH = 40;

const AXIS_LABEL_HEIGHT = typography.caption.lineHeight;
/** react-native-gifted-charts draws the x-axis labels this far below the axis. */
const X_AXIS_LABELS_OFFSET = 7;
/** react-native-gifted-charts leaves this space between the top of its drawing and the plot. */
const CHART_TOP_PADDING = 10;
/**
 * Lets the chart draw above the 100 % line, over the caption row, so markers and
 * labels near 100 % are not cut. react-native-gifted-charts draws 30 px for any
 * value it receives here.
 */
const CHART_OVERFLOW_TOP = 30;
const DRAWING_TOP = CHART_OVERFLOW_TOP + CHART_TOP_PADDING;

const PLOT_HEIGHT =
  OVER_TIME_VIEW_HEIGHT - CAPTION_HEIGHT - CAPTION_GAP - X_AXIS_LABELS_OFFSET - AXIS_LABEL_HEIGHT;

const AXIS_SECTIONS = 4;
const AXIS_STEP_PERCENT = AXIS_MAX_PERCENT / AXIS_SECTIONS;
const PERCENT_SUFFIX = '%';
const NO_SPACING = 0;
const NO_AXIS_LINE = 0;
const HAIRLINE = 1;
const CURVE_THICKNESS = 2;
const CUTOFF_LINE_DASH_WIDTH = 2;
const CUTOFF_LINE_DASH_GAP = 3;
const CUTOFF_LINE_DASH = [CUTOFF_LINE_DASH_WIDTH, CUTOFF_LINE_DASH_GAP];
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

const CUTOFF_LINE: lineDataItem = {
  showVerticalLine: true,
  verticalLineColor: colors.text,
  verticalLineThickness: HAIRLINE,
  verticalLineStrokeDashArray: CUTOFF_LINE_DASH,
  verticalLineHeight: PLOT_HEIGHT,
};

type PlottedMarker = ChartMarker & {
  percent: number;
  markerY: number;
};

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
  const axisLabels = new Map(
    pickAxisLabels(points, cutoffIndex, pointSpacing).map((label) => [label.index, label]),
  );

  const plottedMarkers: PlottedMarker[] = CHART_MARKERS.flatMap((marker) => {
    const percent = percentOfBac[marker.key];
    if (percent === null) {
      return [];
    }
    const axisPercent = clampToAxis(percent);
    return [{ ...marker, percent: axisPercent, markerY: plotY(axisPercent, PLOT_HEIGHT) }];
  });
  const labelPositions = layoutMarkerLabels(plottedMarkers, {
    cutoffX: cutoffIndex * pointSpacing,
    plotWidth,
    minTop: -CAPTION_GAP,
    maxBottom: PLOT_HEIGHT + MARKER_LABEL_HEIGHT / 2,
  });

  const curveData: lineDataItem[] = points.map((point, index) => {
    const axisLabel = axisLabels.get(index);

    return {
      value: point.percentOfBac,
      ...(index === cutoffIndex ? CUTOFF_LINE : {}),
      ...(axisLabel
        ? {
            labelComponent: () => (
              <AxisLabel
                text={axisLabel.text}
                alignment={axisLabel.alignment}
                halfSpacing={pointSpacing / 2}
              />
            ),
          }
        : {}),
    };
  });

  const markerPoint = (marker: PlottedMarker, labelPosition: MarkerLabelPosition) => {
    const labelShift = toLabelShift(labelPosition, marker.markerY, DRAWING_TOP);

    return {
      value: marker.percent,
      customDataPoint: () => <MarkerDot color={marker.color} />,
      dataPointWidth: MARKER_DOT_SIZE,
      dataPointHeight: MARKER_DOT_SIZE,
      dataPointLabelComponent: () => (
        <MarkerLabel
          text={markerLabelText(marker.name, percentOfBac[marker.key])}
          side={labelPosition.side}
        />
      ),
      dataPointLabelWidth: MARKER_LABEL_WIDTH,
      dataPointLabelShiftX: labelShift.x,
      dataPointLabelShiftY: labelShift.y,
    };
  };
  /** A marker is a line of one point: only the cutoff point is drawn. */
  const [firstMarker, secondMarker, thirdMarker] = plottedMarkers.map((marker, markerIndex) =>
    points.map((_, index) =>
      index === cutoffIndex
        ? markerPoint(marker, labelPositions[markerIndex])
        : { value: marker.percent },
    ),
  );

  return (
    <LineChart
      data={curveData}
      data2={firstMarker}
      data3={secondMarker}
      data4={thirdMarker}
      startIndex2={cutoffIndex}
      endIndex2={cutoffIndex}
      startIndex3={cutoffIndex}
      endIndex3={cutoffIndex}
      startIndex4={cutoffIndex}
      endIndex4={cutoffIndex}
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
