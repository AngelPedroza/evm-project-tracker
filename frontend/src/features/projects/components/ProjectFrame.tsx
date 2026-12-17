import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { Edge } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { Id } from '@/shared/api/types';
import { useProjectDetail } from '@/shared/hooks/useProjectDetail';
import { useRefetchOnFocus } from '@/shared/hooks/useRefetchOnFocus';
import { colors } from '@/shared/theme/colors';
import { Toast } from '@/shared/ui/Toast';

import { DeleteProjectDialog } from './DeleteProjectDialog';
import { ProjectActionsMenu } from './ProjectActionsMenu';
import { ProjectAppBar } from './ProjectAppBar';
import { useProjectDeletion } from './useProjectDeletion';

/** The bar shows it while the project is loading or could not be read. */
const UNKNOWN_PROJECT_TITLE = 'Proyecto';
const PROJECT_LIST_ROUTE = '/';
const EDIT_PROJECT_ROUTE = '/projects/[projectId]/edit';
const SAFE_AREA_EDGES: Edge[] = ['top'];

type ProjectFrameProps = {
  projectId: Id;
  /** The tabs of the project. */
  children: ReactNode;
};

/**
 * What surrounds the tabs of a project: the bar with back, the project name, "Editar" and
 * "Más acciones", the menu that deletes the project and its confirmation.
 */
export function ProjectFrame({ projectId, children }: ProjectFrameProps) {
  const router = useRouter();
  const { data: project, reload } = useProjectDetail(projectId);
  useRefetchOnFocus(reload);
  const deletion = useProjectDeletion();

  return (
    <SafeAreaView style={styles.screen} edges={SAFE_AREA_EDGES}>
      <View style={styles.body}>
        <ProjectAppBar
          title={project?.name ?? UNKNOWN_PROJECT_TITLE}
          onBack={() => router.dismissTo(PROJECT_LIST_ROUTE)}
          actions={
            project === null
              ? undefined
              : {
                  onEdit: () =>
                    router.push({ pathname: EDIT_PROJECT_ROUTE, params: { projectId } }),
                  onMoreActions: deletion.openMenu,
                }
          }
        />
        <View style={styles.body}>{children}</View>
        {deletion.isMenuOpen ? (
          <ProjectActionsMenu onDelete={deletion.askToDelete} onClose={deletion.closeMenu} />
        ) : null}
        {deletion.failureMessage ? (
          <Toast message={deletion.failureMessage} onDismiss={deletion.hideFailure} />
        ) : null}
      </View>
      {project ? (
        <DeleteProjectDialog
          visible={deletion.isDeleteDialogOpen}
          projectId={projectId}
          projectName={project.name}
          activityCount={project.activities.length}
          onCancel={deletion.cancelDelete}
          onFailed={deletion.showDeleteFailure}
        />
      ) : null}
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
});
