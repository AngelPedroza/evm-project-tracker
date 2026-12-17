import { ScrollView, StyleSheet, View } from 'react-native';

import type { ProjectDetail } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';

import { FigureRows } from './components/FigureRows';
import { IndexIndicator } from './components/IndexIndicator';
import { StatusLine } from './components/StatusLine';
import { ViewSelector } from './components/ViewSelector';
import { findSummaryView, SUMMARY_VIEWS } from './summaryViews';

const COST_INDEX_NAME = 'Costo';
const COST_INDEX_CODE = 'CPI';
const SCHEDULE_INDEX_NAME = 'Cronograma';
const SCHEDULE_INDEX_CODE = 'SPI';

const DIVIDER_WIDTH = 1;

type ProjectSummaryContentProps = {
  project: ProjectDetail;
  selectedViewKey: string;
  onSelectView: (key: string) => void;
};

/**
 * The summary of a project with activities, in the design's order: the status line, the
 * selector and its selected view, CPI and SPI, and the figures.
 */
export function ProjectSummaryContent({
  project,
  selectedViewKey,
  onSelectView,
}: ProjectSummaryContentProps) {
  const { Component: SelectedView } = findSummaryView(selectedViewKey);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <StatusLine status={project.status} cutoffDate={project.cutoffDate} />
      <ViewSelector options={SUMMARY_VIEWS} selectedKey={selectedViewKey} onSelect={onSelectView} />
      <SelectedView project={project} />
      <View style={styles.indexes}>
        <IndexIndicator
          name={COST_INDEX_NAME}
          code={COST_INDEX_CODE}
          value={project.metrics.cpi}
          status={project.status.cost}
        />
        <IndexIndicator
          name={SCHEDULE_INDEX_NAME}
          code={SCHEDULE_INDEX_CODE}
          value={project.metrics.spi}
          status={project.status.schedule}
        />
      </View>
      <FigureRows figures={project.metrics} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    gap: spacing.lg,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.huge,
  },
  indexes: {
    flexDirection: 'row',
    gap: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: DIVIDER_WIDTH,
    borderTopColor: colors.border,
  },
});
