import { StyleSheet, Text, View } from 'react-native';

import type { Metrics } from '@/shared/api/types';
import { MINUS_SIGN } from '@/shared/format/formatDecimal';
import { formatMoney } from '@/shared/format/formatMoney';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

type Figures = Pick<Metrics, 'bac' | 'eac' | 'vac' | 'cv' | 'sv'>;

type Figure = {
  key: keyof Figures;
  code: string;
  description: string;
  /** Variances show a `+` in front of positive amounts. */
  showPositiveSign: boolean;
};

type FigureRow = {
  id: string;
  figures: Figure[];
};

const FIGURE_ROWS: FigureRow[] = [
  {
    id: 'budget',
    figures: [
      { key: 'bac', code: 'BAC', description: 'Presupuesto', showPositiveSign: false },
      { key: 'eac', code: 'EAC', description: 'Costo al final', showPositiveSign: false },
      { key: 'vac', code: 'VAC', description: 'Variación al final', showPositiveSign: true },
    ],
  },
  {
    id: 'variances',
    figures: [
      { key: 'cv', code: 'CV', description: 'Variación de costo', showPositiveSign: true },
      { key: 'sv', code: 'SV', description: 'Variación de cronograma', showPositiveSign: true },
    ],
  },
];

const CODE_FONT_WEIGHT = '500';
const DIVIDER_WIDTH = 1;

type FigureRowsProps = {
  figures: Figures;
};

export function FigureRows({ figures }: FigureRowsProps) {
  return (
    <>
      {FIGURE_ROWS.map((row) => (
        <View key={row.id} style={styles.row}>
          {row.figures.map(({ key, code, description, showPositiveSign }) => {
            const formattedValue = formatMoney(figures[key], { showPositiveSign });
            const isNegative = formattedValue.startsWith(MINUS_SIGN);

            return (
              <View key={key} style={styles.figure}>
                <Text style={styles.code}>{code}</Text>
                <Text
                  style={[styles.value, isNegative && styles.negativeValue]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {formattedValue}
                </Text>
                <Text style={styles.description}>{description}</Text>
              </View>
            );
          })}
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: DIVIDER_WIDTH,
    borderTopColor: colors.border,
  },
  figure: {
    flex: 1,
    gap: spacing.xxs,
  },
  code: {
    ...typography.caption,
    fontWeight: CODE_FONT_WEIGHT,
    color: colors.text,
  },
  value: {
    ...typography.numberSmall,
    color: colors.text,
  },
  negativeValue: {
    color: colors.danger,
  },
  description: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
