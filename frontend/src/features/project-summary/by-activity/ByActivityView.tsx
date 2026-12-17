import { StyleSheet, View } from 'react-native';

import { formatMoney } from '@/shared/format/formatMoney';
import { spacing } from '@/shared/theme/spacing';

import type { SummaryViewProps } from '../summaryViews';
import { ActivityLegend } from './ActivityLegend';
import { longestTotal } from './barScale';
import { type BarMetric, buildSegments } from './barSegments';
import { StackedBar } from './StackedBar';

type BarDefinition = {
  metric: BarMetric;
  label: string;
};

/** The three bars, top to bottom. */
const BARS: readonly BarDefinition[] = [
  { metric: 'pv', label: 'Planificado' },
  { metric: 'ev', label: 'Completado' },
  { metric: 'ac', label: 'Gastado' },
];

const CHART_NAME = 'Barras apiladas por actividad';
const VALUES_LOCATION = 'Los valores de cada actividad están en la vista Tabla';
const TOTALS_SEPARATOR = '; ';

/**
 * The height the summary keeps for this view, as for the other two: the design's
 * bars (165 px), a 12 px gap and two lines of the numbered list (38 px). The bars
 * take what the list leaves; a list longer than four lines makes the view grow.
 */
const VIEW_MIN_HEIGHT = 215;
/** The design's distance between two bars: 44 px from one to the next. */
const BAR_ROW_GAP = 20;

/** "Por actividad" view: PV, EV and AC as bars of the project, split by activity. */
export function ByActivityView({ project }: SummaryViewProps) {
  const longest = longestTotal(BARS.map(({ metric }) => project.metrics[metric]));
  const totalsDescription = BARS.map(
    ({ metric, label }) => `${label} ${formatMoney(project.metrics[metric])}`,
  ).join(TOTALS_SEPARATOR);

  return (
    <View style={styles.view}>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={`${CHART_NAME}. ${totalsDescription}. ${VALUES_LOCATION}.`}
        style={styles.bars}
      >
        {BARS.map(({ metric, label }) => (
          <StackedBar
            key={metric}
            label={label}
            total={project.metrics[metric]}
            longestTotal={longest}
            segments={buildSegments(project.activities, metric)}
          />
        ))}
      </View>
      <ActivityLegend activities={project.activities} />
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    minHeight: VIEW_MIN_HEIGHT,
    gap: spacing.lg,
  },
  bars: {
    flex: 1,
    justifyContent: 'center',
    gap: BAR_ROW_GAP,
  },
});
