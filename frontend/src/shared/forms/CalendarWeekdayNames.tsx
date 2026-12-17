import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

/** Monday first, as the calendar grid starts the week. */
const WEEKDAY_INITIALS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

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
      {WEEKDAY_INITIALS.map((initial, index) => (
        <Text key={index} style={styles.initial}>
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
