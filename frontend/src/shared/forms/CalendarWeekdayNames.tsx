import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

/** Monday first, as the calendar grid starts the week. The name tells apart the two "M". */
const WEEKDAYS = [
  { name: 'lunes', initial: 'L' },
  { name: 'martes', initial: 'M' },
  { name: 'miércoles', initial: 'M' },
  { name: 'jueves', initial: 'J' },
  { name: 'viernes', initial: 'V' },
  { name: 'sábado', initial: 'S' },
  { name: 'domingo', initial: 'D' },
];

/**
 * The row of day initials above the grid. It is the calendar's `customHeader`: the month and
 * the arrows live in `CalendarNavigation`. Screen readers skip it, because each day already
 * says its full date.
 */
export function CalendarWeekdayNames() {
  return (
    <View
      style={styles.row}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {WEEKDAYS.map(({ name, initial }) => (
        <Text key={name} style={styles.initial}>
          {initial}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  initial: {
    ...typography.caption,
    flex: 1,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});
