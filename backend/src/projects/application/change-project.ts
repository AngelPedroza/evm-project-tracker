import type { Project } from '../domain/project.js';
import type { ProjectRepository } from './ports/project-repository.js';

/**
 * The steps every write on an existing project follows: load the aggregate,
 * apply one change through it and save it. Errors are not caught: a domain
 * error or a `ConcurrencyConflict` from `save` reaches the caller as is, and
 * the server never retries.
 */
export async function changeProject(
  repository: ProjectRepository,
  projectId: string,
  change: (project: Project) => void,
): Promise<void> {
  const project = await repository.getById(projectId);
  change(project);
  await repository.save(project);
}
