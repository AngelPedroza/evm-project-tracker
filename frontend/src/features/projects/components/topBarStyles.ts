import { StyleSheet } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

export const TOP_BAR_MIN_HEIGHT = 56;

/** The row of the project bar and of the form bars, and their one-line title. */
export const topBarStyles = StyleSheet.create({
  bar: {
    minHeight: TOP_BAR_MIN_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.xs,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.barTitle,
    flex: 1,
    paddingHorizontal: spacing.xs,
    color: colors.text,
  },
});
