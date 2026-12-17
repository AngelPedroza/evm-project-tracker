import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { IndexCell } from './IndexCell';
import type { TableColumn } from './tableColumns';
import { NAME_COLUMN_WIDTH, ROW_DIVIDER_WIDTH, ROW_HEIGHT } from './tableLayout';
import type { TableRowValues } from './tableRows';
import { ValueCell } from './ValueCell';

const PROJECT_NAME_FONT_WEIGHT = '600';

type TableRowProps = {
  values: TableRowValues;
  /** The four columns of the group on screen. */
  columns: readonly TableColumn[];
  /** The final "Proyecto" row, with the consolidated values, stands out from the activities. */
  isProjectRow?: boolean;
};

export function TableRow({ values, columns, isProjectRow = false }: TableRowProps) {
  return (
    <View style={[styles.row, isProjectRow && styles.projectRow]}>
      <Text style={[styles.name, isProjectRow && styles.projectName]} numberOfLines={1}>
        {values.name}
      </Text>
      {columns.map(({ key, format, statusKey }) => {
        const text = format(values);

        return (
          <View key={key} style={styles.cell}>
            {statusKey ? (
              <IndexCell text={text} status={values.status[statusKey]} />
            ) : (
              <ValueCell text={text} />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: ROW_HEIGHT,
    borderTopWidth: ROW_DIVIDER_WIDTH,
    borderTopColor: colors.border,
  },
  projectRow: {
    marginHorizontal: -spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surfaceSubtle,
  },
  name: {
    ...typography.status,
    width: NAME_COLUMN_WIDTH,
    color: colors.text,
  },
  projectName: {
    fontWeight: PROJECT_NAME_FONT_WEIGHT,
  },
  cell: {
    flex: 1,
    alignItems: 'flex-end',
  },
});
