import { StyleSheet, Text, View } from 'react-native';

import type { DateOnly, Status } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { formatShortDate } from './formatShortDate';
import { projectStatusText, projectTone, TONE_STYLES } from './projectStatus';

const CUTOFF_PREFIX = 'Hoy, ';
const MARK_SIZE = 18;
const ICON_FONT_SIZE = 9;

type StatusLineProps = {
  status: Status;
  cutoffDate: DateOnly;
};

export function StatusLine({ status, cutoffDate }: StatusLineProps) {
  const { icon, markColor, textColor } = TONE_STYLES[projectTone(status)];

  return (
    <View style={styles.line}>
      <View style={styles.status}>
        <View style={[styles.mark, { backgroundColor: markColor }]}>
          <Text style={styles.icon} accessible={false}>
            {icon}
          </Text>
        </View>
        <Text style={[styles.label, { color: textColor }]} numberOfLines={1}>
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
    flexShrink: 1,
  },
  cutoff: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
