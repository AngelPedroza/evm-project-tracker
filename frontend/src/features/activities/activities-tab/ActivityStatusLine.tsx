import { StyleSheet, Text, View } from 'react-native';

import type { Status } from '@/shared/api/types';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { TONE_STYLES } from '@/shared/ui/statusTone';
import { StatusMark } from '@/shared/ui/StatusMark';

import { activityHealth } from './activityHealth';
import { activityStatusText } from './activityStatusText';
import { healthTone } from './healthTone';

type ActivityStatusLineProps = {
  status: Status;
};

export function ActivityStatusLine({ status }: ActivityStatusLineProps) {
  const tone = healthTone(activityHealth(status));

  return (
    <View style={styles.line}>
      <StatusMark tone={tone} />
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
