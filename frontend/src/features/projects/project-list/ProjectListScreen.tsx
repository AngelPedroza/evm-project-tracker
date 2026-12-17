import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Edge } from 'react-native-safe-area-context';

import { listProjects } from '@/shared/api/projectsApi';
import type { Id, ProjectSummary } from '@/shared/api/types';
import { useApiQuery } from '@/shared/hooks/useApiQuery';
import { useNotice } from '@/shared/hooks/useNotice';
import { useRefetchOnFocus } from '@/shared/hooks/useRefetchOnFocus';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Toast } from '@/shared/ui/Toast';

import { NEW_PROJECT_BUTTON_BOTTOM } from './NewProjectButton';
import { ProjectList } from './ProjectList';
import { ProjectListLoading } from './ProjectListLoading';

const SCREEN_TITLE = 'Proyectos';
const LOAD_ERROR_TITLE = 'No se pudieron cargar los proyectos';
const LOAD_ERROR_MESSAGE = 'Revisa tu conexión a internet e inténtalo de nuevo.';
const RETRY_LABEL = 'Reintentar';

const NEW_PROJECT_ROUTE = '/projects/new';
const PROJECT_ROUTE = '/projects/[projectId]';
const SAFE_AREA_EDGES: Edge[] = ['top', 'bottom'];
const TITLE_BAR_MIN_HEIGHT = 56;

type ProjectListScreenProps = {
  /** The API function that reads the projects. Tests pass a fake one. */
  fetchProjects?: () => Promise<ProjectSummary[]>;
};

export function ProjectListScreen({ fetchProjects = listProjects }: ProjectListScreenProps) {
  const router = useRouter();
  const { data: projects, error, reload } = useApiQuery(fetchProjects);
  useRefetchOnFocus(reload);
  const { notice, hideNotice } = useNotice();

  const openNewProject = () => router.push(NEW_PROJECT_ROUTE);
  const openProject = (projectId: Id) =>
    router.push({ pathname: PROJECT_ROUTE, params: { projectId } });

  return (
    <SafeAreaView style={styles.screen} edges={SAFE_AREA_EDGES}>
      <View style={styles.titleBar}>
        <Text style={styles.title} accessibilityRole="header">
          {SCREEN_TITLE}
        </Text>
      </View>
      <View style={styles.body}>
        {projects === null && error === null ? <ProjectListLoading /> : null}
        {projects === null && error !== null ? (
          <View style={styles.loadError}>
            <ErrorState
              title={LOAD_ERROR_TITLE}
              message={LOAD_ERROR_MESSAGE}
              retryLabel={RETRY_LABEL}
              onRetry={reload}
            />
          </View>
        ) : null}
        {projects !== null ? (
          <ProjectList
            projects={projects}
            onOpenProject={openProject}
            onCreateProject={openNewProject}
            isNewProjectButtonRaised={notice !== null}
          />
        ) : null}
        {notice ? (
          <Toast
            message={notice}
            onDismiss={hideNotice}
            bottomOffset={NEW_PROJECT_BUTTON_BOTTOM}
          />
        ) : null}
      </View>
    </SafeAreaView>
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
  titleBar: {
    minHeight: TITLE_BAR_MIN_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  title: {
    ...typography.screenTitle,
    color: colors.text,
  },
  loadError: {
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
});
