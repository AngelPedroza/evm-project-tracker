import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import type { Id, ProjectDetail } from '@/shared/api/types';
import { useNotice } from '@/shared/hooks/useNotice';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';
import { useRefetchOnFocus } from '@/shared/hooks/useRefetchOnFocus';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { LoadingState } from '@/shared/ui/LoadingState';
import { Toast } from '@/shared/ui/Toast';

import { FigureRows } from './components/FigureRows';
import { IndexIndicator } from './components/IndexIndicator';
import { StatusLine } from './components/StatusLine';
import { ViewSelector } from './components/ViewSelector';
import { DEFAULT_SUMMARY_VIEW_KEY, findSummaryView, SUMMARY_VIEWS } from './summaryViews';

const NOT_FOUND_STATUS_CODE = 404;

const LOADING_LABEL = 'Cargando el proyecto';
const LOAD_ERROR_STATE = {
  title: 'No se pudo cargar el proyecto',
  message: 'Revisa tu conexión a internet e inténtalo de nuevo.',
  retryLabel: 'Reintentar',
};
const NOT_FOUND_STATE = {
  title: 'Este proyecto ya no existe',
  message: 'Puede que lo hayan eliminado. Vuelve a la lista para ver los proyectos disponibles.',
  retryLabel: 'Volver a la lista',
};
const NO_ACTIVITIES_STATE = {
  title: 'Aún no hay actividades',
  message: 'Agrega la primera para calcular los indicadores del proyecto.',
};
const NEW_ACTIVITY_LABEL = 'Nueva actividad';

const COST_INDEX_NAME = 'Costo';
const COST_INDEX_CODE = 'CPI';
const SCHEDULE_INDEX_NAME = 'Cronograma';
const SCHEDULE_INDEX_CODE = 'SPI';

const DIVIDER_WIDTH = 1;

type ProjectSummaryScreenProps = {
  projectId: Id;
  /** Reads the project. The app leaves it out and reads from the API; tests pass a fake. */
  fetchProject?: (projectId: Id) => Promise<ProjectDetail>;
};

export function ProjectSummaryScreen({ projectId, fetchProject }: ProjectSummaryScreenProps) {
  const router = useRouter();
  const { data: project, error, reload } = useProjectDetail(projectId, fetchProject);
  useRefetchOnFocus(reload);
  const { notice, hideNotice } = useNotice();
  const [selectedViewKey, setSelectedViewKey] = useState(DEFAULT_SUMMARY_VIEW_KEY);
  const noticeToast = notice ? <Toast message={notice} onDismiss={hideNotice} /> : null;

  if (project === null) {
    const errorState =
      error?.statusCode === NOT_FOUND_STATUS_CODE
        ? { ...NOT_FOUND_STATE, onRetry: () => router.dismissTo('/') }
        : { ...LOAD_ERROR_STATE, onRetry: reload };

    return (
      <View style={styles.screen}>
        {error ? <ErrorState {...errorState} /> : <LoadingState label={LOADING_LABEL} />}
        {noticeToast}
      </View>
    );
  }

  if (project.activities.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyState
          {...NO_ACTIVITIES_STATE}
          action={{
            label: NEW_ACTIVITY_LABEL,
            onPress: () =>
              router.push({
                pathname: '/projects/[projectId]/new-activity',
                params: { projectId },
              }),
          }}
        />
        {noticeToast}
      </View>
    );
  }

  const { Component: SelectedView } = findSummaryView(selectedViewKey);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <StatusLine status={project.status} cutoffDate={project.cutoffDate} />
        <ViewSelector
          options={SUMMARY_VIEWS}
          selectedKey={selectedViewKey}
          onSelect={setSelectedViewKey}
        />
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
      {noticeToast}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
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
