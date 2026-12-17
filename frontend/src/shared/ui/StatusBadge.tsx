import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

export type CostStatus = 'UNDER_BUDGET' | 'ON_BUDGET' | 'OVER_BUDGET' | 'NOT_AVAILABLE';
export type ScheduleStatus = 'AHEAD' | 'ON_SCHEDULE' | 'BEHIND' | 'NOT_AVAILABLE';
export type IndicatorStatus = CostStatus | ScheduleStatus;

type StatusTone = 'good' | 'bad' | 'notAvailable';

type ToneStyle = { icon: string; markColor: string; textColor: string };

const TONE_STYLES: Record<StatusTone, ToneStyle> = {
  good: { icon: '▲', markColor: colors.statusGood, textColor: colors.statusGoodText },
  bad: { icon: '▼', markColor: colors.statusBad, textColor: colors.statusBadText },
  notAvailable: {
    icon: '–',
    markColor: colors.statusNotAvailable,
    textColor: colors.statusNotAvailableText,
  },
};

const STATUS_PRESENTATION: Record<IndicatorStatus, { label: string; tone: StatusTone }> = {
  UNDER_BUDGET: { label: 'Bajo presupuesto', tone: 'good' },
  ON_BUDGET: { label: 'En presupuesto', tone: 'good' },
  OVER_BUDGET: { label: 'Sobre presupuesto', tone: 'bad' },
  AHEAD: { label: 'Adelantado', tone: 'good' },
  ON_SCHEDULE: { label: 'Según el plan', tone: 'good' },
  BEHIND: { label: 'Atrasado', tone: 'bad' },
  NOT_AVAILABLE: { label: 'Sin datos', tone: 'notAvailable' },
};

const MARK_SIZE = 18;
const ICON_FONT_SIZE = 9;

type StatusBadgeProps = {
  status: IndicatorStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, tone } = STATUS_PRESENTATION[status];
  const { icon, markColor, textColor } = TONE_STYLES[tone];

  return (
    <View style={styles.badge}>
      <View style={[styles.mark, { backgroundColor: markColor }]}>
        <Text style={styles.icon} accessible={false}>
          {icon}
        </Text>
      </View>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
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
  mark: {
    width: MARK_SIZE,
    height: MARK_SIZE,
    borderRadius: MARK_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    color: colors.textOnInverse,
    fontSize: ICON_FONT_SIZE,
    lineHeight: ICON_FONT_SIZE,
  },
  label: {
    ...typography.status,
  },
});
