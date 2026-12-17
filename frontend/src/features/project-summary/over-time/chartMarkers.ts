import type { PercentOfBac } from '@/shared/api/types';
import { formatPercent } from '@/shared/format/formatPercent';
import { colors } from '@/shared/theme/colors';

import type { LabelPlacement, LabelSide } from './markerLayout';

type MarkerKey = keyof PercentOfBac;

export type ChartMarker = {
  key: MarkerKey;
  name: string;
  color: string;
  preferredSide: LabelSide;
  placement: LabelPlacement;
};

/**
 * The three points drawn on the cutoff date, in drawing order. As in the design,
 * the planned value is labelled to the left, above its point, and the other two
 * to the right.
 */
export const CHART_MARKERS: readonly ChartMarker[] = [
  {
    key: 'pv',
    name: 'Planificado',
    color: colors.chartPlannedValue,
    preferredSide: 'left',
    placement: 'above',
  },
  {
    key: 'ev',
    name: 'Completado',
    color: colors.chartEarnedValue,
    preferredSide: 'right',
    placement: 'beside',
  },
  {
    key: 'ac',
    name: 'Gastado',
    color: colors.chartActualCost,
    preferredSide: 'right',
    placement: 'beside',
  },
];

/** `Planificado 36%`, or `Planificado N/A` when the API has no value. */
export function markerLabelText(name: string, percent: number | null): string {
  return `${name} ${formatPercent(percent)}`;
}
