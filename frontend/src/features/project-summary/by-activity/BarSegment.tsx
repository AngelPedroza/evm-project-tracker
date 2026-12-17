import { useState } from 'react';
import { type LayoutChangeEvent, StyleSheet, Text, View } from 'react-native';

import { typography } from '@/shared/theme/typography';

import type { ActivityColor } from './activityIdentity';
import { segmentNumberFits } from './barSegments';

const NOT_MEASURED_WIDTH = 0;
const SEGMENT_RADIUS = 3;
const NUMBER_FONT_WEIGHT = '500';

type BarSegmentProps = {
  /** Drawing weight: the segment's share of its bar. */
  value: number;
  number: number;
  color: ActivityColor;
};

/** One activity's part of a bar. It prints the activity number only when the number fits. */
export function BarSegment({ value, number, color }: BarSegmentProps) {
  const [width, setWidth] = useState(NOT_MEASURED_WIDTH);

  const handleLayout = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);

  return (
    <View
      onLayout={handleLayout}
      style={[styles.segment, { flex: value, backgroundColor: color.fill }]}
    >
      {segmentNumberFits(width, number) ? (
        <Text style={[styles.number, { color: color.ink }]}>{number}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  segment: {
    justifyContent: 'center',
    borderRadius: SEGMENT_RADIUS,
  },
  number: {
    ...typography.caption,
    fontWeight: NUMBER_FONT_WEIGHT,
    textAlign: 'center',
  },
});
