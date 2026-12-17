import { StyleSheet, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

export const MARKER_DOT_SIZE = 12;
const RING_WIDTH = 2;

type MarkerDotProps = {
  color: string;
};

/** A dot of 8 px of color inside a 2 px ring of the surface color, so overlapping dots stay apart. */
export function MarkerDot({ color }: MarkerDotProps) {
  return <View style={[styles.dot, { backgroundColor: color }]} />;
}

const styles = StyleSheet.create({
  dot: {
    width: MARKER_DOT_SIZE,
    height: MARKER_DOT_SIZE,
    borderRadius: MARKER_DOT_SIZE / 2,
    borderWidth: RING_WIDTH,
    borderColor: colors.background,
  },
});
