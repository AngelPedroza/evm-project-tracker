import type { Project } from '../../domain/project.js';

export const PROJECT_REPOSITORY = Symbol('ProjectRepository');

export interface ProjectRepository {
  /** Returns every project, the most recently created first. */
  findAll(): Promise<Project[]>;

  /** Throws `ProjectNotFound` when the project does not exist. */
  getById(projectId: string): Promise<Project>;

  /**
   * Creates the project or replaces the whole aggregate.
   * Throws `ConcurrencyConflict` when the stored project changed since it was loaded.
   */
  save(project: Project): Promise<void>;

  /** Throws `ProjectNotFound` when the project does not exist. */
  delete(projectId: string): Promise<void>;
}
