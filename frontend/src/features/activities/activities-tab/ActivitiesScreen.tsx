import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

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

import { ActivityActions } from './ActivityActions';
import { ActivityDetail } from './ActivityDetail';
import { ActivitySelector } from './ActivitySelector';
import { AllActivitiesList } from './AllActivitiesList';
import { sortActivities } from './sortActivities';

const LOADING_LABEL = 'Cargando las actividades';
const ERROR_TITLE = 'No se pudieron cargar las actividades';
const ERROR_MESSAGE = 'Revisa tu conexión e inténtalo de nuevo.';
const RETRY_LABEL = 'Reintentar';
const EMPTY_TITLE = 'Aún no hay actividades';
const EMPTY_MESSAGE = 'Agrega la primera para calcular los indicadores del proyecto.';
const NEW_ACTIVITY_LABEL = 'Nueva actividad';
/**
 * A notice sits on the detail, just above the fixed buttons: with the top padding of the
 * buttons it leaves 16 px over them, as in the design.
 */
const NOTICE_ABOVE_ACTIONS_OFFSET = spacing.xs;

type ActivitiesScreenProps = {
  projectId: Id;
  /** The activity to show. Without it, the first one of the selector. */
  activityId?: Id;
  /** Reads the project. Tests pass a fake one; the app uses the API. */
  fetchProject?: (projectId: Id) => Promise<ProjectDetail>;
};

/**
 * The "Actividades" tab: a selector with the activities that ask for attention
 * first and, under it, the chosen activity. One phone screen, without scroll.
 */
export function ActivitiesScreen({ projectId, activityId, fetchProject }: ActivitiesScreenProps) {
  const router = useRouter();
  const { data: project, error, reload } = useProjectDetail(projectId, fetchProject);
  useRefetchOnFocus(reload);
  const { notice, hideNotice } = useNotice();
  const [isListOpen, setIsListOpen] = useState(false);
  const noticeToast = notice ? <Toast message={notice} onDismiss={hideNotice} /> : null;

  function openNewActivity() {
    setIsListOpen(false);
    router.push({ pathname: '/projects/[projectId]/new-activity', params: { projectId } });
  }

  if (error !== null) {
    return (
      <View style={styles.screen}>
        <ErrorState
          title={ERROR_TITLE}
          message={ERROR_MESSAGE}
          retryLabel={RETRY_LABEL}
          onRetry={reload}
        />
        {noticeToast}
      </View>
    );
  }

  if (project === null) {
    return (
      <View style={styles.screen}>
        <LoadingState label={LOADING_LABEL} />
        {noticeToast}
      </View>
    );
  }

  if (project.activities.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyState
          title={EMPTY_TITLE}
          message={EMPTY_MESSAGE}
          action={{ label: NEW_ACTIVITY_LABEL, onPress: openNewActivity }}
        />
        {noticeToast}
      </View>
    );
  }

  const activities = sortActivities(project.activities);
  const selected = activities.find((activity) => activity.id === activityId) ?? activities[0];
  const activityParams = { projectId, activityId: selected.id };

  function selectActivity(nextActivityId: Id) {
    setIsListOpen(false);
    router.setParams({ activityId: nextActivityId });
  }

  return (
    <View style={styles.screen}>
      <ActivitySelector
        activities={activities}
        selectedId={selected.id}
        isListOpen={isListOpen}
        onSelect={selectActivity}
        onToggleList={() => setIsListOpen((isOpen) => !isOpen)}
      />
      <View style={styles.body}>
        <View style={styles.detail}>
          <ActivityDetail activity={selected} />
          {notice ? (
            <Toast
              message={notice}
              onDismiss={hideNotice}
              bottomOffset={NOTICE_ABOVE_ACTIONS_OFFSET}
            />
          ) : null}
        </View>
        <ActivityActions
          onUpdateProgress={() =>
            router.push({
              pathname: '/projects/[projectId]/activity/[activityId]/update-progress',
              params: activityParams,
            })
          }
          onEdit={() =>
            router.push({
              pathname: '/projects/[projectId]/activity/[activityId]/edit',
              params: activityParams,
            })
          }
        />
        {isListOpen ? (
          <AllActivitiesList
            activities={activities}
            selectedId={selected.id}
            onSelect={selectActivity}
            onCreate={openNewActivity}
            onClose={() => setIsListOpen(false)}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
  },
  detail: {
    flex: 1,
    overflow: 'hidden',
  },
});
