import type { Status } from '@/shared/api/types';
import { formatIndex } from '@/shared/format/formatIndex';
import { formatMoney } from '@/shared/format/formatMoney';
import { formatPercent } from '@/shared/format/formatPercent';

import type { TableRowValues } from './tableRows';

/**
 * The columns of the "Tabla" view, in three groups of four so they fit a phone
 * without horizontal scroll. Every cell shows a value of the API, only formatted.
 * A new column or group is one more entry here.
 */

export type TableColumn = {
  key: string;
  header: string;
  format: (row: TableRowValues) => string;
  /** CPI and SPI only: the API status that picks the mark next to the number. */
  statusKey?: keyof Status;
};

export type ColumnGroup = {
  key: string;
  label: string;
  columns: readonly TableColumn[];
};

type MoneyMetric = 'bac' | 'pv' | 'ev' | 'ac' | 'eac';
type VarianceMetric = 'cv' | 'sv' | 'vac';
type IndexMetric = 'cpi' | 'spi';
type PercentValue = 'plannedPercent' | 'completedPercent';

const VARIANCE_FORMAT = { showPositiveSign: true };

function moneyColumn(metric: MoneyMetric, header: string): TableColumn {
  return { key: metric, header, format: ({ metrics }) => formatMoney(metrics[metric]) };
}

function varianceColumn(metric: VarianceMetric, header: string): TableColumn {
  return {
    key: metric,
    header,
    format: ({ metrics }) => formatMoney(metrics[metric], VARIANCE_FORMAT),
  };
}

function indexColumn(metric: IndexMetric, header: string, statusKey: keyof Status): TableColumn {
  return { key: metric, header, format: ({ metrics }) => formatIndex(metrics[metric]), statusKey };
}

function percentColumn(value: PercentValue, header: string): TableColumn {
  return { key: value, header, format: (row) => formatPercent(row[value]) };
}

export const COLUMN_GROUPS: readonly ColumnGroup[] = [
  {
    key: 'values',
    label: 'Valores',
    columns: [
      moneyColumn('bac', 'BAC'),
      moneyColumn('pv', 'PV'),
      moneyColumn('ev', 'EV'),
      moneyColumn('ac', 'AC'),
    ],
  },
  {
    key: 'cost',
    label: 'Costo',
    columns: [
      varianceColumn('cv', 'CV'),
      indexColumn('cpi', 'CPI', 'cost'),
      moneyColumn('eac', 'EAC'),
      varianceColumn('vac', 'VAC'),
    ],
  },
  {
    key: 'schedule',
    label: 'Cronograma',
    columns: [
      percentColumn('plannedPercent', 'Plan'),
      percentColumn('completedPercent', 'Hecho'),
      varianceColumn('sv', 'SV'),
      indexColumn('spi', 'SPI', 'schedule'),
    ],
  },
];

const DEFAULT_COLUMN_GROUP = COLUMN_GROUPS[0];

export const DEFAULT_COLUMN_GROUP_KEY = DEFAULT_COLUMN_GROUP.key;

export function findColumnGroup(key: string): ColumnGroup {
  return COLUMN_GROUPS.find((group) => group.key === key) ?? DEFAULT_COLUMN_GROUP;
}
