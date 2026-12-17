import { StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

import { MARKER_LABEL_HEIGHT, MARKER_LABEL_WIDTH } from './markerLayout';
import type { LabelSide } from './markerLayout';

const LABEL_FONT_WEIGHT = '500';

type MarkerLabelProps = {
  text: string;
  /** Side of the cutoff line the label is on. It reads toward the line. */
  side: LabelSide;
};

export function MarkerLabel({ text, side }: MarkerLabelProps) {
  return (
    <Text style={[styles.label, side === 'left' && styles.leftSide]} numberOfLines={1}>
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    ...typography.caption,
    width: MARKER_LABEL_WIDTH,
    height: MARKER_LABEL_HEIGHT,
    fontWeight: LABEL_FONT_WEIGHT,
    color: colors.text,
  },
  leftSide: {
    textAlign: 'right',
  },
});
