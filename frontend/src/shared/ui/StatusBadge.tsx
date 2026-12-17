import { StyleSheet, Text, View } from 'react-native';

import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { StatusMark } from './StatusMark';
import { type IndicatorStatus, indicatorTone, TONE_STYLES } from './statusTone';

const STATUS_LABELS: Record<IndicatorStatus, string> = {
  UNDER_BUDGET: 'Bajo presupuesto',
  ON_BUDGET: 'En presupuesto',
  OVER_BUDGET: 'Sobre presupuesto',
  AHEAD: 'Adelantado',
  ON_SCHEDULE: 'Según el plan',
  BEHIND: 'Atrasado',
  NOT_AVAILABLE: 'Sin datos',
};

type StatusBadgeProps = {
  status: IndicatorStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const tone = indicatorTone(status);

  return (
    <View style={styles.badge}>
      <StatusMark tone={tone} />
      <Text style={[styles.label, { color: TONE_STYLES[tone].textColor }]}>
        {STATUS_LABELS[status]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
  },
  label: {
    ...typography.status,
  },
});
