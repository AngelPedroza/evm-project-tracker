import { StyleSheet, Text, View } from 'react-native';

import type { Status } from '@/shared/api/types';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { activityHealth } from './activityHealth';
import { activityStatusText } from './activityStatusText';
import { StatusDot } from './StatusDot';
import { healthTone, TONE_STYLES } from './statusTone';

type ActivityStatusLineProps = {
  status: Status;
};

export function ActivityStatusLine({ status }: ActivityStatusLineProps) {
  const tone = healthTone(activityHealth(status));

  return (
    <View style={styles.line}>
      <StatusDot tone={tone} />
      <Text style={[styles.text, { color: TONE_STYLES[tone].textColor }]}>
        {activityStatusText(status)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  text: {
    ...typography.status,
    flexShrink: 1,
  },
});
