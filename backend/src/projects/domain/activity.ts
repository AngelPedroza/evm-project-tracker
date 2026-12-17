import { assertEndsAfterStart } from './date-range.js';
import { NotLatestProgressUpdate, ProgressUpdateNotFound } from './errors.js';
import { ProgressUpdate } from './progress-update.js';

export type ProgressHistory = readonly [ProgressUpdate, ...ProgressUpdate[]];

export interface ActivityState {
  id: string;
  name: string;
  bac: number;
  startDate: Date;
  endDate: Date;
  progressUpdates: ProgressHistory;
}

export class Activity {
  readonly id: string;
  readonly bac: number;
  readonly startDate: Date;
  readonly endDate: Date;
  private currentName: string;
  private readonly history: ProgressUpdate[];

  constructor(state: ActivityState) {
    assertEndsAfterStart(state.startDate, state.endDate);
    this.id = state.id;
    this.bac = state.bac;
    this.startDate = state.startDate;
    this.endDate = state.endDate;
    this.currentName = state.name;
    this.history = [...state.progressUpdates];
  }

  get name(): string {
    return this.currentName;
  }

  get progressUpdates(): readonly ProgressUpdate[] {
    return this.history;
  }

  get currentProgress(): ProgressUpdate {
    return this.history[this.history.length - 1];
  }

  rename(name: string): void {
    this.currentName = name;
  }

  recordProgress(update: ProgressUpdate): void {
    this.history.push(update);
  }

  correctLastProgress(
    updateId: string,
    percentComplete: number,
    actualCost: number,
  ): void {
    const latest = this.currentProgress;
    if (latest.id !== updateId) {
      throw this.history.some((update) => update.id === updateId)
        ? new NotLatestProgressUpdate(updateId)
        : new ProgressUpdateNotFound(updateId);
    }
    this.history[this.history.length - 1] = latest.corrected(
      percentComplete,
      actualCost,
    );
  }
}
