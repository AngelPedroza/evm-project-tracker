import { StyleSheet, Text, View } from 'react-native';

import type { DateOnly, Status } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { StatusMark } from '@/shared/ui/StatusMark';
import { TONE_STYLES } from '@/shared/ui/statusTone';

import { formatShortDate } from './formatShortDate';
import { projectStatusText, projectTone } from './projectStatus';

const CUTOFF_PREFIX = 'Hoy, ';

type StatusLineProps = {
  status: Status;
  cutoffDate: DateOnly;
};

export function StatusLine({ status, cutoffDate }: StatusLineProps) {
  const tone = projectTone(status);

  return (
    <View style={styles.line}>
      <View style={styles.status}>
        <StatusMark tone={tone} />
        <Text style={[styles.label, { color: TONE_STYLES[tone].textColor }]} numberOfLines={1}>
          {projectStatusText(status)}
        </Text>
      </View>
      <Text style={styles.cutoff}>{`${CUTOFF_PREFIX}${formatShortDate(cutoffDate)}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  status: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    ...typography.status,
    flexShrink: 1,
  },
  cutoff: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
