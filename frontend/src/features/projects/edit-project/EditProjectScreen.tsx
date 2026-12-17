import { useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';
import type { Edge } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

import { updateProject } from '@/shared/api/projectsApi';
import type { Id, ProjectDetail, ProjectInput } from '@/shared/api/types';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';
import { colors } from '@/shared/theme/colors';
import { ErrorState } from '@/shared/ui/ErrorState';
import { LoadingState } from '@/shared/ui/LoadingState';

import { isNotFound } from '../components/apiErrorKinds';
import { FormTopBar } from '../components/FormTopBar';
import { EDIT_PROJECT_TITLE, EditProjectForm } from './EditProjectForm';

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
const PROJECT_LIST_ROUTE = '/';
const SAFE_AREA_EDGES: Edge[] = ['top', 'bottom'];

type EditProjectScreenProps = {
  projectId: Id;
  /** Reads the project. The app leaves it out and uses the API; tests pass a fake. */
  fetchProject?: (projectId: Id) => Promise<ProjectDetail>;
  /** Sends the changes. The app leaves it out and uses the API; tests pass a fake. */
  saveProject?: (projectId: Id, input: ProjectInput) => Promise<void>;
};

/** Changes the name and the dates of a project. Saving goes back to the project. */
export function EditProjectScreen({
  projectId,
  fetchProject,
  saveProject = updateProject,
}: EditProjectScreenProps) {
  const router = useRouter();
  const { data: project, error, isLoading, reload } = useProjectDetail(projectId, fetchProject);

  if (error === null && project !== null && !isLoading) {
    return (
      <EditProjectForm
        projectId={projectId}
        initialValues={{
          name: project.name,
          startDate: project.startDate,
          endDate: project.endDate,
        }}
        saveProject={saveProject}
        onReload={reload}
      />
    );
  }

  const errorState =
    error !== null && isNotFound(error)
      ? { ...NOT_FOUND_STATE, onRetry: () => router.dismissTo(PROJECT_LIST_ROUTE) }
      : { ...LOAD_ERROR_STATE, onRetry: reload };

  return (
    <SafeAreaView style={styles.screen} edges={SAFE_AREA_EDGES}>
      <FormTopBar title={EDIT_PROJECT_TITLE} onClose={() => router.back()} />
      {error ? <ErrorState {...errorState} /> : <LoadingState label={LOADING_LABEL} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
