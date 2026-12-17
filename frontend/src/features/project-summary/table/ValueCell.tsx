import { StyleSheet, Text } from 'react-native';

import { MINUS_SIGN } from '@/shared/format/formatDecimal';
import { NOT_AVAILABLE_TEXT } from '@/shared/format/notAvailable';
import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

import { TABULAR_NUMBERS } from './tableLayout';

/** The size of the row names, without their weight: 13 px text on 18 px lines. */
const VALUE_TEXT = {
  fontSize: typography.status.fontSize,
  lineHeight: typography.status.lineHeight,
};

type ValueCellProps = {
  /** The value, already formatted. */
  text: string;
};

/** A number of the table: negatives in red, N/A in grey. */
export function ValueCell({ text }: ValueCellProps) {
  const isNegative = text.startsWith(MINUS_SIGN);
  const isNotAvailable = text === NOT_AVAILABLE_TEXT;

  return (
    <Text
      style={[
        styles.value,
        isNegative && styles.negativeValue,
        isNotAvailable && styles.notAvailableValue,
      ]}
      numberOfLines={1}
      adjustsFontSizeToFit
    >
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  value: {
    ...VALUE_TEXT,
    fontVariant: TABULAR_NUMBERS,
    color: colors.text,
  },
  negativeValue: {
    color: colors.danger,
  },
  notAvailableValue: {
    color: colors.statusNotAvailableText,
  },
});
