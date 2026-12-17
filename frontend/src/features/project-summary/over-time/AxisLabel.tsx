import { StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';
import type { AxisLabelAlignment } from './timeAxis';
import { AXIS_LABEL_WIDTH } from './timeAxis';

type AxisLabelProps = {
  text: string;
  alignment: AxisLabelAlignment;
  /**
   * react-native-gifted-charts renders an x-axis label in a box as wide as the
   * spacing between points, centered on its point. This label is wider than that
   * box: it is centered on it, or it starts or ends `halfSpacing` inside it, so
   * that its edge sits on the point.
   */
  halfSpacing: number;
};

export function AxisLabel({ text, alignment, halfSpacing }: AxisLabelProps) {
  const edgeMargin = {
    marginLeft: alignment === 'start' ? halfSpacing : 0,
    marginRight: alignment === 'end' ? halfSpacing : 0,
  };

  return (
    <Text style={[styles.label, ALIGNMENT_STYLES[alignment], edgeMargin]} numberOfLines={1}>
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    ...typography.caption,
    width: AXIS_LABEL_WIDTH,
    color: colors.textSecondary,
  },
  start: {
    alignSelf: 'flex-start',
    textAlign: 'left',
  },
  center: {
    alignSelf: 'center',
    textAlign: 'center',
  },
  end: {
    alignSelf: 'flex-end',
    textAlign: 'right',
  },
});

const ALIGNMENT_STYLES: Record<AxisLabelAlignment, (typeof styles)[AxisLabelAlignment]> = {
  start: styles.start,
  center: styles.center,
  end: styles.end,
};
