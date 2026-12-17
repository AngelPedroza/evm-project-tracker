import type { lineDataItem } from 'react-native-gifted-charts';

import type { PercentOfBac, PlannedValuePoint } from '@/shared/api/types';

import type { ChartMarker } from './chartMarkers';
import { CHART_MARKERS, markerLabelText } from './chartMarkers';
import { MARKER_DOT_SIZE, MarkerDot } from './MarkerDot';
import { MarkerLabel } from './MarkerLabel';
import type { MarkerLabelPosition } from './markerLayout';
import {
  clampToAxis,
  layoutMarkerLabels,
  MARKER_LABEL_HEIGHT,
  MARKER_LABEL_WIDTH,
  plotY,
  toLabelShift,
} from './markerLayout';
import { CAPTION_GAP, DRAWING_TOP, PLOT_HEIGHT } from './overTimeLayout';

type PlottedMarker = ChartMarker & {
  percent: number;
  markerY: number;
};

type MarkerLinesInput = {
  points: readonly PlannedValuePoint[];
  cutoffIndex: number;
  /** Distance in px between two consecutive days. */
  pointSpacing: number;
  plotWidth: number;
  /** PV, EV and AC as a percentage of the BAC, as the API returns them. */
  percentOfBac: PercentOfBac;
};

/** The markers with a value, at their height on the axis. A value the API did not return has no marker. */
function plotMarkers(percentOfBac: PercentOfBac): PlottedMarker[] {
  return CHART_MARKERS.flatMap((marker) => {
    const percent = percentOfBac[marker.key];
    if (percent === null) {
      return [];
    }
    const axisPercent = clampToAxis(percent);
    return [{ ...marker, percent: axisPercent, markerY: plotY(axisPercent, PLOT_HEIGHT) }];
  });
}

/** The point of a marker on the cutoff line: its dot and its label at `labelPosition`. */
function markerPoint(
  marker: PlottedMarker,
  labelPosition: MarkerLabelPosition,
  percentOfBac: PercentOfBac,
): lineDataItem {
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
}

/**
 * The PV, EV and AC of the cutoff date as the second, third and fourth lines of the
 * chart. A marker is a line of one point: only the cutoff point is drawn.
 */
export function buildMarkerLines({
  points,
  cutoffIndex,
  pointSpacing,
  plotWidth,
  percentOfBac,
}: MarkerLinesInput) {
  const plottedMarkers = plotMarkers(percentOfBac);
  const labelPositions = layoutMarkerLabels(plottedMarkers, {
    cutoffX: cutoffIndex * pointSpacing,
    plotWidth,
    minTop: -CAPTION_GAP,
    maxBottom: PLOT_HEIGHT + MARKER_LABEL_HEIGHT / 2,
  });
  const [firstMarker, secondMarker, thirdMarker] = plottedMarkers.map((marker, markerIndex) =>
    points.map((_, index) =>
      index === cutoffIndex
        ? markerPoint(marker, labelPositions[markerIndex], percentOfBac)
        : { value: marker.percent },
    ),
  );

  return {
    data2: firstMarker,
    data3: secondMarker,
    data4: thirdMarker,
    startIndex2: cutoffIndex,
    endIndex2: cutoffIndex,
    startIndex3: cutoffIndex,
    endIndex3: cutoffIndex,
    startIndex4: cutoffIndex,
    endIndex4: cutoffIndex,
  };
}
