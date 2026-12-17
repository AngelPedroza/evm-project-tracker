import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

import type { TableColumn } from './tableColumns';
import { HEADER_ROW_HEIGHT, NAME_COLUMN_WIDTH } from './tableLayout';

const NAME_HEADER = 'Actividad';
const COLUMN_HEADER_FONT_WEIGHT = '500';

type TableHeaderRowProps = {
  columns: readonly TableColumn[];
};

export function TableHeaderRow({ columns }: TableHeaderRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.nameHeader}>{NAME_HEADER}</Text>
      {columns.map(({ key, header }) => (
        <Text key={key} style={styles.columnHeader} numberOfLines={1}>
          {header}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: HEADER_ROW_HEIGHT,
  },
  nameHeader: {
    ...typography.caption,
    width: NAME_COLUMN_WIDTH,
    color: colors.textSecondary,
  },
  columnHeader: {
    ...typography.caption,
    flex: 1,
    textAlign: 'right',
    fontWeight: COLUMN_HEADER_FONT_WEIGHT,
    color: colors.text,
  },
});
