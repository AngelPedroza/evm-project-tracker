export abstract class DomainError extends Error {
  protected constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class ProjectNotFound extends DomainError {
  constructor(readonly projectId: string) {
    super(`Project ${projectId} was not found`);
  }
}

export class ActivityNotFound extends DomainError {
  constructor(readonly activityId: string) {
    super(`Activity ${activityId} was not found`);
  }
}

export class ProgressUpdateNotFound extends DomainError {
  constructor(readonly progressUpdateId: string) {
    super(`Progress update ${progressUpdateId} was not found`);
  }
}

export class ActivityOutOfProjectRange extends DomainError {
  constructor(readonly activityId: string) {
    super(`Activity ${activityId} falls outside the dates of its project`);
  }
}

export class InvalidDateRange extends DomainError {
  constructor() {
    super('The end date must be after the start date');
  }
}

export class NotLatestProgressUpdate extends DomainError {
  constructor(readonly progressUpdateId: string) {
    super(
      `Progress update ${progressUpdateId} is not the latest one, so it cannot be corrected`,
    );
  }
}
