import { StyleSheet, Text, View } from 'react-native';

import type { CostStatus, ScheduleStatus } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { TONE_STYLES, indicatorTone } from '../components/projectStatus';
import { TABULAR_NUMBERS } from './tableLayout';

/** What the mark says to a screen reader, as the design writes it. */
const MARK_DESCRIPTIONS: Record<keyof typeof TONE_STYLES, string> = {
  good: 'en 1 o por encima',
  bad: 'por debajo de 1',
  notAvailable: 'no disponible',
};

const MARK_FONT_SIZE = 9;

type IndexCellProps = {
  /** The CPI or SPI, already formatted. */
  text: string;
  /** The API's interpretation of this index. It alone picks the mark. */
  status: CostStatus | ScheduleStatus;
};

/** A CPI or SPI cell: the number with a mark that has its own shape, not only its colour. */
export function IndexCell({ text, status }: IndexCellProps) {
  const tone = indicatorTone(status);
  const { icon, markColor } = TONE_STYLES[tone];

  return (
    <View style={styles.cell} accessible accessibilityLabel={`${text}, ${MARK_DESCRIPTIONS[tone]}`}>
      <Text style={[styles.mark, { color: markColor }]}>{icon}</Text>
      <Text style={styles.value} numberOfLines={1}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  mark: {
    fontSize: MARK_FONT_SIZE,
  },
  value: {
    ...typography.status,
    fontVariant: TABULAR_NUMBERS,
    color: colors.text,
  },
});
