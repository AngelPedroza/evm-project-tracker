import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import type { Id, ProjectSummary } from '@/shared/api/types';
import { spacing } from '@/shared/theme/spacing';
import { EmptyState } from '@/shared/ui/EmptyState';

import { ALL_PROJECTS, countProjectsByFilter, filterProjects } from './filterProjects';
import type { ProjectFilter, StatusFilter } from './filterProjects';
import { NEW_PROJECT_BUTTON_HEIGHT, NewProjectButton } from './NewProjectButton';
import { NoResultsState } from './NoResultsState';
import { ProjectCard } from './ProjectCard';
import { ProjectFilters } from './ProjectFilters';

const NO_PROJECTS_TITLE = 'Aún no hay proyectos';
const NO_PROJECTS_MESSAGE = 'Crea el primero para registrar sus actividades y ver sus indicadores.';
const SHOW_ALL_LABEL = 'Ver todos';

const NO_RESULTS_TEXTS: Record<StatusFilter, { title: string; message: string }> = {
  WITH_ALERTS: {
    title: 'Ningún proyecto tiene alertas',
    message: 'Todos los proyectos van en buen estado o aún no tienen datos.',
  },
  ON_TRACK: {
    title: 'Ningún proyecto va en buen estado',
    message: 'Todos los proyectos tienen alertas o aún no tienen datos.',
  },
  NO_DATA: {
    title: 'Ningún proyecto está sin datos',
    message: 'Todos los proyectos tienen alertas o van en buen estado.',
  },
};

/** Room under the last card so the floating button does not cover it. */
const LIST_BOTTOM_PADDING = NEW_PROJECT_BUTTON_HEIGHT + spacing.xl * 2;

type ProjectListProps = {
  projects: ProjectSummary[];
  onOpenProject: (projectId: Id) => void;
  onCreateProject: () => void;
  /** True while the screen shows a notice where the "Nuevo proyecto" button goes. */
  isNewProjectButtonRaised: boolean;
};

export function ProjectList({
  projects,
  onOpenProject,
  onCreateProject,
  isNewProjectButtonRaised,
}: ProjectListProps) {
  const [filter, setFilter] = useState<ProjectFilter>(ALL_PROJECTS);
  const newProjectButton = (
    <NewProjectButton onPress={onCreateProject} isRaised={isNewProjectButtonRaised} />
  );

  if (projects.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.noProjects}>
          <EmptyState title={NO_PROJECTS_TITLE} message={NO_PROJECTS_MESSAGE} />
        </View>
        {newProjectButton}
      </View>
    );
  }

  const visibleProjects = filterProjects(projects, filter);
  const showAllProjects = () => setFilter(ALL_PROJECTS);

  return (
    <View style={styles.container}>
      <FlatList
        data={visibleProjects}
        keyExtractor={(project) => project.id}
        renderItem={({ item }) => <ProjectCard project={item} onOpen={onOpenProject} />}
        ListHeaderComponent={
          <ProjectFilters
            selected={filter}
            counts={countProjectsByFilter(projects)}
            onSelect={setFilter}
          />
        }
        ListEmptyComponent={
          filter === ALL_PROJECTS ? undefined : (
            <NoResultsState
              {...NO_RESULTS_TEXTS[filter]}
              actionLabel={SHOW_ALL_LABEL}
              onAction={showAllProjects}
            />
          )
        }
        contentContainerStyle={styles.listContent}
      />
      {visibleProjects.length > 0 ? newProjectButton : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  noProjects: {
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  listContent: {
    gap: spacing.xl,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingBottom: LIST_BOTTOM_PADDING,
  },
});
