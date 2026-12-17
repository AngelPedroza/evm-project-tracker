import { StyleSheet, Text, View } from 'react-native';

import { formatMoney } from '@/shared/format/formatMoney';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { BarSegment } from './BarSegment';
import { emptyTrackWeight } from './barScale';
import type { Segment } from './barSegments';

/** The design's bar: 24 px thick, with a 92 px column for its name. */
const BAR_HEIGHT = 24;
const LABEL_WIDTH = 92;
/** Surface gap between two segments of the bar. */
const SEGMENT_GAP = 2;
/** Every total gets the same width, so the free width of the track, and the scale, is the same in the three bars. */
const TOTAL_WIDTH = 72;
const TOTAL_FONT_WEIGHT = '500';

type StackedBarProps = {
  /** "Planificado", "Completado" or "Gastado". */
  label: string;
  /** The project's own total for this bar, as the API returns it. */
  total: number;
  /** Total of the longest of the three bars: it sets the shared scale. */
  longestTotal: number;
  segments: Segment[];
};

/** One bar: the project total of a metric, split into one segment per activity. */
export function StackedBar({ label, total, longestTotal, segments }: StackedBarProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
      <View style={styles.track}>
        <View style={[styles.bar, { flex: total }]}>
          {segments.map(({ activityId, value, number, color }) => (
            <BarSegment key={activityId} value={value} number={number} color={color} />
          ))}
        </View>
        <Text style={styles.total} numberOfLines={1} adjustsFontSizeToFit>
          {formatMoney(total)}
        </Text>
        <View style={{ flex: emptyTrackWeight(total, longestTotal) }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: BAR_HEIGHT,
  },
  label: {
    ...typography.caption,
    width: LABEL_WIDTH,
    color: colors.text,
  },
  track: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: BAR_HEIGHT,
  },
  bar: {
    flexDirection: 'row',
    gap: SEGMENT_GAP,
    height: BAR_HEIGHT,
  },
  total: {
    ...typography.caption,
    fontWeight: TOTAL_FONT_WEIGHT,
    width: TOTAL_WIDTH,
    paddingLeft: spacing.md,
    color: colors.text,
  },
});
