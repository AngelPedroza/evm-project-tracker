export class ConcurrencyConflict extends Error {
  constructor(readonly projectId: string) {
    super(`Project ${projectId} was changed by another request`);
    this.name = new.target.name;
  }
}
