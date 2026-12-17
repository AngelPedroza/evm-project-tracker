import { Activity } from '../../../src/projects/domain/activity.js';
import { ProjectNotFound } from '../../../src/projects/domain/errors.js';
import { Project } from '../../../src/projects/domain/project.js';
import { ConcurrencyConflict } from '../../../src/projects/application/errors.js';
import type { ProjectRepository } from '../../../src/projects/application/ports/project-repository.js';

const NOT_STORED_VERSION = 0;

interface StoredProject {
  project: Project;
  version: number;
}

export class InMemoryProjectRepository implements ProjectRepository {
  private readonly storedProjects = new Map<string, StoredProject>();
  private readonly loadedVersions = new WeakMap<Project, number>();

  // A Map keeps the order in which each id was first saved, which is the
  // creation order: reversing it puts the most recently created first.
  findAll(): Promise<Project[]> {
    const projects = [...this.storedProjects.values()]
      .reverse()
      .map((stored) => this.handOut(stored));
    return Promise.resolve(projects);
  }

  getById(projectId: string): Promise<Project> {
    const stored = this.storedProjects.get(projectId);
    if (!stored) {
      return Promise.reject(new ProjectNotFound(projectId));
    }
    return Promise.resolve(this.handOut(stored));
  }

  save(project: Project): Promise<void> {
    const storedVersion =
      this.storedProjects.get(project.id)?.version ?? NOT_STORED_VERSION;
    const loadedVersion =
      this.loadedVersions.get(project) ?? NOT_STORED_VERSION;
    if (loadedVersion !== storedVersion) {
      return Promise.reject(new ConcurrencyConflict(project.id));
    }
    const nextVersion = storedVersion + 1;
    this.storedProjects.set(project.id, {
      project: copyProject(project),
      version: nextVersion,
    });
    this.loadedVersions.set(project, nextVersion);
    return Promise.resolve();
  }

  delete(projectId: string): Promise<void> {
    if (!this.storedProjects.delete(projectId)) {
      return Promise.reject(new ProjectNotFound(projectId));
    }
    return Promise.resolve();
  }

  private handOut(stored: StoredProject): Project {
    const copy = copyProject(stored.project);
    this.loadedVersions.set(copy, stored.version);
    return copy;
  }
}

function copyProject(project: Project): Project {
  return new Project({
    id: project.id,
    name: project.name,
    startDate: project.startDate,
    endDate: project.endDate,
    activities: project.activities.map(copyActivity),
  });
}

function copyActivity(activity: Activity): Activity {
  const [firstUpdate, ...laterUpdates] = activity.progressUpdates;
  return new Activity({
    id: activity.id,
    name: activity.name,
    bac: activity.bac,
    startDate: activity.startDate,
    endDate: activity.endDate,
    progressUpdates: [firstUpdate, ...laterUpdates],
  });
}
