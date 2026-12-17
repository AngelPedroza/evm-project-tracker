import { Activity } from './activity.js';
import { assertEndsAfterStart } from './date-range.js';
import { ActivityNotFound, ActivityOutOfProjectRange } from './errors.js';
import type { ActivityInput } from './evm/evaluate-activity.js';
import {
  evaluateProject,
  type ProjectEvaluation,
} from './evm/evaluate-project.js';
import {
  plannedValueCurve,
  type PlannedValuePoint,
} from './evm/planned-value-curve.js';
import { ProgressUpdate } from './progress-update.js';

export interface ProjectState {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  activities?: readonly Activity[];
}

export class Project {
  readonly id: string;
  private currentName: string;
  private currentStartDate: Date;
  private currentEndDate: Date;
  private readonly activityList: Activity[];

  constructor(state: ProjectState) {
    const activities = state.activities ?? [];
    assertEndsAfterStart(state.startDate, state.endDate);
    assertActivitiesInRange(activities, state.startDate, state.endDate);
    this.id = state.id;
    this.currentName = state.name;
    this.currentStartDate = state.startDate;
    this.currentEndDate = state.endDate;
    this.activityList = [...activities];
  }

  get name(): string {
    return this.currentName;
  }

  get startDate(): Date {
    return this.currentStartDate;
  }

  get endDate(): Date {
    return this.currentEndDate;
  }

  get activities(): readonly Activity[] {
    return this.activityList;
  }

  reschedule(name: string, startDate: Date, endDate: Date): void {
    assertEndsAfterStart(startDate, endDate);
    assertActivitiesInRange(this.activityList, startDate, endDate);
    this.currentName = name;
    this.currentStartDate = startDate;
    this.currentEndDate = endDate;
  }

  addActivity(activity: Activity): void {
    assertActivitiesInRange(
      [activity],
      this.currentStartDate,
      this.currentEndDate,
    );
    this.activityList.push(activity);
  }

  removeActivity(activityId: string): void {
    const activity = this.findActivity(activityId);
    this.activityList.splice(this.activityList.indexOf(activity), 1);
  }

  renameActivity(activityId: string, name: string): void {
    this.findActivity(activityId).rename(name);
  }

  recordProgress(activityId: string, update: ProgressUpdate): void {
    this.findActivity(activityId).recordProgress(update);
  }

  correctLastProgress(
    activityId: string,
    updateId: string,
    percentComplete: number,
    actualCost: number,
  ): void {
    this.findActivity(activityId).correctLastProgress(
      updateId,
      percentComplete,
      actualCost,
    );
  }

  evaluate(cutoff: Date): ProjectEvaluation {
    return evaluateProject(this.activityList.map(toActivityInput), cutoff);
  }

  plannedValueCurve(): PlannedValuePoint[] {
    return plannedValueCurve(
      this.activityList.map(toActivityInput),
      this.currentStartDate,
      this.currentEndDate,
    );
  }

  private findActivity(activityId: string): Activity {
    const activity = this.activityList.find(
      (candidate) => candidate.id === activityId,
    );
    if (!activity) {
      throw new ActivityNotFound(activityId);
    }
    return activity;
  }
}

function toActivityInput(activity: Activity): ActivityInput {
  const { currentProgress } = activity;

  return {
    id: activity.id,
    name: activity.name,
    bac: activity.bac,
    startDate: activity.startDate,
    endDate: activity.endDate,
    percentComplete: currentProgress.percentComplete,
    actualCost: currentProgress.actualCost,
    lastUpdateId: currentProgress.id,
    lastUpdatedAt: currentProgress.recordedAt,
  };
}

function assertActivitiesInRange(
  activities: readonly Activity[],
  startDate: Date,
  endDate: Date,
): void {
  const outOfRange = activities.find(
    (activity) =>
      activity.startDate.getTime() < startDate.getTime() ||
      activity.endDate.getTime() > endDate.getTime(),
  );
  if (outOfRange) {
    throw new ActivityOutOfProjectRange(outOfRange.id);
  }
}
