import type { DateOnly, PlannedValuePoint } from '@/shared/api/types';

import { formatShortDate } from '../components/formatShortDate';

export const CUTOFF_AXIS_TEXT = 'Hoy';

/** Width of the box of an x-axis label. It fits `30 ene` and `Hoy`. */
export const AXIS_LABEL_WIDTH = 48;

/** A date label closer than this to "Hoy" (in px) would touch it, so it is left out. */
const MIN_DISTANCE_TO_CUTOFF = 56;

const YEAR_SUFFIX = / \d{4}$/;

export type AxisLabelAlignment = 'start' | 'center' | 'end';

export type AxisLabel = {
  /** Index of the curve point the label sits under. */
  index: number;
  text: string;
  alignment: AxisLabelAlignment;
};

/**
 * Index of the curve point at the cutoff date. A cutoff before the project starts
 * sits on the first point, and one after it ends sits on the last point.
 */
export function findCutoffIndex(
  points: readonly PlannedValuePoint[],
  cutoffDate: DateOnly,
): number {
  const index = points.findIndex((point) => point.date >= cutoffDate);

  return index === -1 ? points.length - 1 : index;
}

/** Writes an axis date without the year: `1 nov`. */
export function formatAxisDate(date: DateOnly): string {
  return formatShortDate(date).replace(YEAR_SUFFIX, '');
}

function cutoffAlignment(distanceFromStart: number, distanceFromEnd: number): AxisLabelAlignment {
  const halfLabel = AXIS_LABEL_WIDTH / 2;

  if (distanceFromStart < halfLabel) {
    return 'start';
  }
  if (distanceFromEnd < halfLabel) {
    return 'end';
  }
  return 'center';
}

/**
 * The x-axis labels: the first date, "Hoy" under the cutoff and the last date.
 * `spacing` is the distance in px between two consecutive points.
 */
export function pickAxisLabels(
  points: readonly PlannedValuePoint[],
  cutoffIndex: number,
  spacing: number,
): AxisLabel[] {
  const lastIndex = points.length - 1;
  const distanceToCutoff = (index: number) => Math.abs(index - cutoffIndex) * spacing;

  const dateLabels: AxisLabel[] = [
    { index: 0, text: formatAxisDate(points[0].date), alignment: 'start' },
    { index: lastIndex, text: formatAxisDate(points[lastIndex].date), alignment: 'end' },
  ];
  const cutoffLabel: AxisLabel = {
    index: cutoffIndex,
    text: CUTOFF_AXIS_TEXT,
    alignment: cutoffAlignment(distanceToCutoff(0), distanceToCutoff(lastIndex)),
  };
  const visibleDateLabels = dateLabels.filter(
    (label) => distanceToCutoff(label.index) >= MIN_DISTANCE_TO_CUTOFF,
  );

  return [...visibleDateLabels, cutoffLabel];
}
