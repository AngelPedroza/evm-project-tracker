import { sampleProjectDetail } from '@/shared/api/sampleData';

import { findColumnGroup } from './tableColumns';
import { activityRowValues, type TableRowValues } from './tableRows';

const [, projectsApi, mobileApp] = sampleProjectDetail.activities;

function cellText(groupKey: string, columnKey: string, row: TableRowValues): string | undefined {
  const column = findColumnGroup(groupKey).columns.find(({ key }) => key === columnKey);
  return column?.format(row);
}

describe('table columns', () => {
  it('formats one column of each group for an activity', () => {
    const row = activityRowValues(projectsApi);

    expect(cellText('values', 'bac', row)).toBe('$10.000');
    expect(cellText('cost', 'cv', row)).toBe('−$2.000');
    expect(cellText('schedule', 'plannedPercent', row)).toBe('50%');
  });

  it('shows N/A when the activity CPI is null', () => {
    expect(cellText('cost', 'cpi', activityRowValues(mobileApp))).toBe('N/A');
  });
});
