import { typography } from '@/shared/theme/typography';

/**
 * Vertical layout of the "En el tiempo" view, in px. The view keeps the same
 * height in every state, so the summary still fits one screen.
 */

/** The design's line chart: a 326 × 196 drawing at the 358 px content width of a 390 px phone. */
export const OVER_TIME_VIEW_HEIGHT = 215;

/** Row above the plot with the budget, and any value the API did not return. */
export const CAPTION_HEIGHT = 16;

/** Space between the caption row and the 100 % line. Marker labels near the top may use it. */
export const CAPTION_GAP = 8;

/** Height of the x-axis labels, under the plot. */
export const AXIS_LABEL_HEIGHT = typography.caption.lineHeight;
/** react-native-gifted-charts draws the x-axis labels this far below the axis. */
const X_AXIS_LABELS_OFFSET = 7;
/** react-native-gifted-charts leaves this space between the top of its drawing and the plot. */
const CHART_TOP_PADDING = 10;
/**
 * Lets the chart draw above the 100 % line, over the caption row, so markers and
 * labels near 100 % are not cut. react-native-gifted-charts draws 30 px for any
 * value it receives here.
 */
export const CHART_OVERFLOW_TOP = 30;
/** Space the chart draws above its 100 % line. */
export const DRAWING_TOP = CHART_OVERFLOW_TOP + CHART_TOP_PADDING;

/** Height of the plot, from the 0 % line (the x axis) to the 100 % line. */
export const PLOT_HEIGHT =
  OVER_TIME_VIEW_HEIGHT - CAPTION_HEIGHT - CAPTION_GAP - X_AXIS_LABELS_OFFSET - AXIS_LABEL_HEIGHT;
