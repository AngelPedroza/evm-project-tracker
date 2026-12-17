export class ProgressUpdate {
  constructor(
    readonly id: string,
    readonly percentComplete: number,
    readonly actualCost: number,
    readonly recordedAt: Date,
  ) {}

  corrected(percentComplete: number, actualCost: number): ProgressUpdate {
    return new ProgressUpdate(
      this.id,
      percentComplete,
      actualCost,
      this.recordedAt,
    );
  }
}
