import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { spacing } from '@/shared/theme/spacing';

import type { SummaryViewProps } from '../summaryViews';
import { ColumnGroupSwitcher } from './ColumnGroupSwitcher';
import { TableHeaderRow } from './TableHeaderRow';
import { TableRow } from './TableRow';
import { COLUMN_GROUPS, DEFAULT_COLUMN_GROUP_KEY, findColumnGroup } from './tableColumns';
import { ROW_HEIGHT } from './tableLayout';
import { activityRowValues, projectRowValues } from './tableRows';

const TABLE_LABEL = 'Indicadores por actividad y del proyecto';
/**
 * The design's table with four activities: column groups switcher (36 px), an
 * 8 px gap, the header (24 px) and five 32 px rows, the last one "Proyecto".
 */
const VIEW_HEIGHT = 228;
/** Activity rows that fit in the view. More than these scroll between the header and "Proyecto". */
const VISIBLE_ACTIVITY_ROWS = 4;
const ACTIVITY_ROWS_MAX_HEIGHT = VISIBLE_ACTIVITY_ROWS * ROW_HEIGHT;

/**
 * "Tabla" view: the indicators of every activity and of the project, one group
 * of columns at a time. It only formats what the API returns.
 */
export function ActivitiesTableView({ project }: SummaryViewProps) {
  const [selectedGroupKey, setSelectedGroupKey] = useState(DEFAULT_COLUMN_GROUP_KEY);
  const { columns } = findColumnGroup(selectedGroupKey);

  return (
    <View style={styles.view}>
      <ColumnGroupSwitcher
        groups={COLUMN_GROUPS}
        selectedKey={selectedGroupKey}
        onSelect={setSelectedGroupKey}
      />
      <View accessibilityLabel={TABLE_LABEL}>
        <TableHeaderRow columns={columns} />
        <ScrollView style={styles.activityRows} nestedScrollEnabled>
          {project.activities.map((activity) => (
            <TableRow key={activity.id} values={activityRowValues(activity)} columns={columns} />
          ))}
        </ScrollView>
        <TableRow values={projectRowValues(project)} columns={columns} isProjectRow />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    height: VIEW_HEIGHT,
    gap: spacing.md,
  },
  activityRows: {
    flexGrow: 0,
    maxHeight: ACTIVITY_ROWS_MAX_HEIGHT,
  },
});
