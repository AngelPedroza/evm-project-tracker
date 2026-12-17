import type { DateOnly } from '@/shared/api/types';
import { formatMoney } from '@/shared/format/formatMoney';
import { formatPercent } from '@/shared/format/formatPercent';

import { formatShortDate } from '../components/formatShortDate';
import { CUTOFF_AXIS_TEXT, formatAxisDate } from './timeAxis';

export const CHART_TITLE = 'Avance acumulado como porcentaje del presupuesto';

const LIST_SEPARATOR = ', ';
const LAST_LIST_SEPARATOR = ' y ';

type DescribedValue = {
  name: string;
  percent: number | null;
  amount: number;
};

type ChartSummary = {
  startDate: DateOnly;
  endDate: DateOnly;
  cutoffDate: DateOnly;
  values: readonly DescribedValue[];
};

function joinAsList(items: readonly string[]): string {
  const allButLast = items.slice(0, -1).join(LIST_SEPARATOR);
  const last = items[items.length - 1];

  return allButLast ? `${allButLast}${LAST_LIST_SEPARATOR}${last}` : last;
}

function describeValue({ name, percent, amount }: DescribedValue): string {
  return `${name.toLowerCase()} ${formatPercent(percent)} (${formatMoney(amount)})`;
}

/**
 * What a screen reader says for the chart, for example: "Avance acumulado como
 * porcentaje del presupuesto, del 1 nov al 30 ene. Hoy, 16 dic 2026: planificado
 * 36% ($8.600), completado 25% ($6.000) y gastado 35% ($8.300)."
 */
export function describeChart({ startDate, endDate, cutoffDate, values }: ChartSummary): string {
  const span = `del ${formatAxisDate(startDate)} al ${formatAxisDate(endDate)}`;
  const today = `${CUTOFF_AXIS_TEXT}, ${formatShortDate(cutoffDate)}`;

  return `${CHART_TITLE}, ${span}. ${today}: ${joinAsList(values.map(describeValue))}.`;
}
