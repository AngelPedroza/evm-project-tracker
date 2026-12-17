import { StyleSheet, Text, View } from 'react-native';

import type { Activity } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { activityColor, activityNumber } from './activityIdentity';

const COLUMN_GAP = 14;
const SWATCH_SIZE = 10;
const SWATCH_RADIUS = 2;
const NAME_FONT_WEIGHT = '400';

type ActivityLegendProps = {
  activities: readonly Pick<Activity, 'id' | 'name'>[];
};

/** The numbered list under the bars: it says which activity each segment is. */
export function ActivityLegend({ activities }: ActivityLegendProps) {
  return (
    <View style={styles.legend}>
      {activities.map((activity, position) => (
        <View key={activity.id} accessible style={styles.entry}>
          <View style={[styles.swatch, { backgroundColor: activityColor(position).fill }]} />
          <Text style={styles.number}>{activityNumber(position)}</Text>
          <Text style={styles.name} numberOfLines={1}>
            {activity.name}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.xxs,
    columnGap: COLUMN_GAP,
  },
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    gap: spacing.xs,
  },
  swatch: {
    width: SWATCH_SIZE,
    height: SWATCH_SIZE,
    borderRadius: SWATCH_RADIUS,
  },
  number: {
    ...typography.status,
    color: colors.text,
  },
  name: {
    ...typography.status,
    fontWeight: NAME_FONT_WEIGHT,
    flexShrink: 1,
    color: colors.text,
  },
});
