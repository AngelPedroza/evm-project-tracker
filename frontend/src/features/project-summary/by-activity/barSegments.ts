import type { Activity, Id } from '@/shared/api/types';

import { type ActivityColor, activityColor, activityNumber } from './activityIdentity';

/** The metrics drawn as bars: planned value, earned value and actual cost. */
export type BarMetric = 'pv' | 'ev' | 'ac';

export type Segment = {
  activityId: Id;
  number: number;
  /** The API's value for the bar's metric, used only as a drawing weight. */
  value: number;
  color: ActivityColor;
};

/** Width of one digit of the segment number, at the caption size. */
const NUMBER_DIGIT_WIDTH = 7;
/** Free space the number needs around it inside the segment: 3 px on each side. */
const NUMBER_HORIZONTAL_PADDING = 6;

/**
 * The segments of the bar of `metric`, one per activity, in the order of the
 * list. An activity with 0 in that metric has no segment in the bar.
 */
export function buildSegments(
  activities: readonly Pick<Activity, 'id' | 'metrics'>[],
  metric: BarMetric,
): Segment[] {
  return activities
    .map((activity, position) => ({
      activityId: activity.id,
      number: activityNumber(position),
      value: activity.metrics[metric],
      color: activityColor(position),
    }))
    .filter((segment) => segment.value > 0);
}

/** Whether the activity number fits inside a segment of this width, with room on both sides. */
export function segmentNumberFits(segmentWidth: number, segmentNumber: number): boolean {
  const numberWidth = String(segmentNumber).length * NUMBER_DIGIT_WIDTH;

  return segmentWidth >= numberWidth + NUMBER_HORIZONTAL_PADDING;
}
