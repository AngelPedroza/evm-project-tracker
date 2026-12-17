import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import type { Id, ProjectDetail } from '@/shared/api/types';
import { useNotice } from '@/shared/hooks/useNotice';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';
import { useRefetchOnFocus } from '@/shared/hooks/useRefetchOnFocus';
import { colors } from '@/shared/theme/colors';
import { Toast } from '@/shared/ui/Toast';

import { ActivitiesTabFallback } from './ActivitiesTabFallback';
import { ActivityBrowser } from './ActivityBrowser';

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

  function openNewActivity() {
    router.push({ pathname: '/projects/[projectId]/new-activity', params: { projectId } });
  }

  if (error !== null || project === null || project.activities.length === 0) {
    return (
      <View style={styles.screen}>
        <ActivitiesTabFallback
          hasLoadError={error !== null}
          isLoading={project === null}
          onRetry={reload}
          onNewActivity={openNewActivity}
        />
        {notice ? <Toast message={notice} onDismiss={hideNotice} /> : null}
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ActivityBrowser
        projectId={projectId}
        activities={project.activities}
        activityId={activityId}
        notice={notice}
        onNoticeDismiss={hideNotice}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
