import type { lineDataItem } from 'react-native-gifted-charts';

import type { PlannedValuePoint } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';

import { AxisLabel } from './AxisLabel';
import { PLOT_HEIGHT } from './overTimeLayout';
import { pickAxisLabels } from './timeAxis';

const CUTOFF_LINE_THICKNESS = 1;
const CUTOFF_LINE_DASH_WIDTH = 2;
const CUTOFF_LINE_DASH_GAP = 3;
const CUTOFF_LINE_DASH = [CUTOFF_LINE_DASH_WIDTH, CUTOFF_LINE_DASH_GAP];

const CUTOFF_LINE: lineDataItem = {
  showVerticalLine: true,
  verticalLineColor: colors.text,
  verticalLineThickness: CUTOFF_LINE_THICKNESS,
  verticalLineStrokeDashArray: CUTOFF_LINE_DASH,
  verticalLineHeight: PLOT_HEIGHT,
};

/**
 * The planned value line, one item per day of the project: the dashed cutoff line
 * goes on the cutoff day and each x-axis label under its day.
 * `pointSpacing` is the distance in px between two consecutive days.
 */
export function buildCurveData(
  points: readonly PlannedValuePoint[],
  cutoffIndex: number,
  pointSpacing: number,
): lineDataItem[] {
  const axisLabels = new Map(
    pickAxisLabels(points, cutoffIndex, pointSpacing).map((label) => [label.index, label]),
  );

  return points.map((point, index) => {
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
}
