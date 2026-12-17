import { StyleSheet, Text, View } from 'react-native';

import type { Activity } from '@/shared/api/types';
import { formatMoney } from '@/shared/format/formatMoney';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { LastUpdateLine } from '../activities-tab/LastUpdateLine';

const BUDGET_LABEL = 'Presupuesto de la actividad';

type ActivityHeadingProps = {
  activity: Activity;
};

/** The activity being updated: its name, its budget and when its progress was last reported. */
export function ActivityHeading({ activity }: ActivityHeadingProps) {
  return (
    <View style={styles.heading}>
      <Text style={styles.name} accessibilityRole="header">
        {activity.name}
      </Text>
      <Text style={styles.budget}>{`${BUDGET_LABEL}: ${formatMoney(activity.bac)}`}</Text>
      <LastUpdateLine
        daysSinceProgressUpdate={activity.daysSinceProgressUpdate}
        progressUpdatedAt={activity.progressUpdatedAt}
        plannedPercentAtLastUpdate={activity.plannedPercentAtLastUpdate}
        plannedPercent={activity.plannedPercent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: spacing.xs,
  },
  name: {
    ...typography.sectionTitle,
    color: colors.text,
  },
  budget: {
    ...typography.status,
    color: colors.textSecondary,
  },
});
