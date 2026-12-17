/**
 * Where the markers of the cutoff date and their labels go. Every vertical
 * position is in px from the top of the plot, which is the 100 % line.
 */

const AXIS_MIN_PERCENT = 0;
export const AXIS_MAX_PERCENT = 100;

/** Width of the box of a marker label. It fits `Completado 100%`. */
export const MARKER_LABEL_WIDTH = 112;
export const MARKER_LABEL_HEIGHT = 16;
/** Horizontal distance between the cutoff line and the side of a label. */
const LABEL_GAP = 10;
/** A label placed above its marker leaves this gap over the marker's center. */
const ABOVE_MARKER_GAP = 4;

export type LabelSide = 'left' | 'right';
/** `above` keeps the label over its marker; `beside` centers it on the marker. */
export type LabelPlacement = 'above' | 'beside';

export type MarkerLabelRequest = {
  key: string;
  /** Vertical position of the marker's center. */
  markerY: number;
  preferredSide: LabelSide;
  placement: LabelPlacement;
};

export type MarkerLabelPosition = {
  key: string;
  side: LabelSide;
  /** Vertical position of the top of the label. */
  top: number;
};

export type LabelArea = {
  /** Horizontal position of the cutoff line, from the left of the plot. */
  cutoffX: number;
  plotWidth: number;
  /** Highest top a label may have. */
  minTop: number;
  /** Lowest bottom a label may have. */
  maxBottom: number;
};

/** The axis goes from 0 % to 100 % of the BAC: a value outside it is drawn at that edge. */
export function clampToAxis(percent: number): number {
  return Math.min(Math.max(percent, AXIS_MIN_PERCENT), AXIS_MAX_PERCENT);
}

/** Vertical position of a percentage of the axis in a plot of `plotHeight` px. */
export function plotY(percent: number, plotHeight: number): number {
  return ((AXIS_MAX_PERCENT - percent) / AXIS_MAX_PERCENT) * plotHeight;
}

function fitsOnSide(side: LabelSide, { cutoffX, plotWidth }: LabelArea): boolean {
  const reach = LABEL_GAP + MARKER_LABEL_WIDTH;

  return side === 'left' ? cutoffX - reach >= 0 : cutoffX + reach <= plotWidth;
}

function sideFor(preferredSide: LabelSide, area: LabelArea): LabelSide {
  if (fitsOnSide(preferredSide, area)) {
    return preferredSide;
  }
  return preferredSide === 'left' ? 'right' : 'left';
}

function preferredTop({ markerY, placement }: MarkerLabelRequest): number {
  return placement === 'above'
    ? markerY - MARKER_LABEL_HEIGHT - ABOVE_MARKER_GAP
    : markerY - MARKER_LABEL_HEIGHT / 2;
}

/**
 * Stacks the labels of one side inside the area without overlaps: each one goes
 * below the previous one when they would touch, and the stack moves up if it ends
 * below `maxBottom`. `tops` must be sorted from top to bottom.
 */
function stackTops(tops: readonly number[], { minTop, maxBottom }: LabelArea): number[] {
  const lowestTop = maxBottom - MARKER_LABEL_HEIGHT;
  const stacked = tops.map((top) => Math.min(Math.max(top, minTop), lowestTop));
  const lastIndex = stacked.length - 1;

  for (let index = 1; index <= lastIndex; index += 1) {
    stacked[index] = Math.max(stacked[index], stacked[index - 1] + MARKER_LABEL_HEIGHT);
  }
  for (let index = lastIndex; index >= 0; index -= 1) {
    const limit = index === lastIndex ? lowestTop : stacked[index + 1] - MARKER_LABEL_HEIGHT;
    stacked[index] = Math.min(stacked[index], limit);
  }

  return stacked;
}

/**
 * Places the label of each marker next to the cutoff line, on its preferred side
 * when it fits, so that no two labels overlap. Returns them in the order of `requests`.
 */
export function layoutMarkerLabels(
  requests: readonly MarkerLabelRequest[],
  area: LabelArea,
): MarkerLabelPosition[] {
  const sides: LabelSide[] = ['left', 'right'];
  const wanted = requests.map((request, order) => ({
    order,
    key: request.key,
    side: sideFor(request.preferredSide, area),
    top: preferredTop(request),
  }));

  const placed = sides.flatMap((side) => {
    const onSide = wanted
      .filter((label) => label.side === side)
      .sort((first, second) => first.top - second.top);
    const tops = stackTops(
      onSide.map((label) => label.top),
      area,
    );

    return onSide.map((label, index) => ({ ...label, top: tops[index] }));
  });

  return placed
    .sort((first, second) => first.order - second.order)
    .map(({ key, side, top }) => ({ key, side, top }));
}

/**
 * react-native-gifted-charts places a data point label at the point's height
 * minus `drawingTop` (the space the chart draws above its 100 % line), and centers
 * it on the point. Returns the shifts that move it to `position`.
 */
export function toLabelShift(
  position: MarkerLabelPosition,
  markerY: number,
  drawingTop: number,
): { x: number; y: number } {
  const halfWidthAndGap = LABEL_GAP + MARKER_LABEL_WIDTH / 2;

  return {
    x: position.side === 'right' ? halfWidthAndGap : -halfWidthAndGap,
    y: position.top - markerY + drawingTop,
  };
}
