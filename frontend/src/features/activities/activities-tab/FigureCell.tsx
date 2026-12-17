import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const FIGURE_LINE_HEIGHT = 22;
const FIGURE_FONT_WEIGHT = '500';

type FigureCellProps = {
  label: string;
  /** Already formatted, for example `$8.000`, `40%` or `N/A`. */
  value: string;
  isNegative?: boolean;
};

export function FigureCell({ label, value, isNegative = false }: FigureCellProps) {
  return (
    <View style={styles.cell}>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
      <Text
        style={[styles.value, isNegative && styles.negative]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xxs,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  value: {
    fontSize: typography.body.fontSize,
    lineHeight: FIGURE_LINE_HEIGHT,
    fontWeight: FIGURE_FONT_WEIGHT,
    fontVariant: ['tabular-nums'],
    color: colors.text,
  },
  negative: {
    color: colors.danger,
  },
});
