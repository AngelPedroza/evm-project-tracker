import { Types } from 'mongoose';
import { Activity, type ProgressHistory } from '../../domain/activity.js';
import { ProgressUpdate } from '../../domain/progress-update.js';
import { Project } from '../../domain/project.js';

// The stored shape of the aggregate: what MongoDB holds and what is written
// back. The three levels keep their `_id`, so ids never change between saves.
export interface ProgressUpdateRecord {
  _id: Types.ObjectId;
  percentComplete: number;
  actualCost: number;
  recordedAt: Date;
}

export interface ActivityRecord {
  _id: Types.ObjectId;
  name: string;
  bac: number;
  startDate: Date;
  endDate: Date;
  progressUpdates: ProgressUpdateRecord[];
}

export interface ProjectRecord {
  _id: Types.ObjectId;
  name: string;
  startDate: Date;
  endDate: Date;
  activities: ActivityRecord[];
}

export function toDomain(record: ProjectRecord): Project {
  return new Project({
    id: record._id.toHexString(),
    name: record.name,
    startDate: record.startDate,
    endDate: record.endDate,
    activities: record.activities.map(toDomainActivity),
  });
}

export function toPersistence(project: Project): ProjectRecord {
  return {
    _id: new Types.ObjectId(project.id),
    name: project.name,
    startDate: project.startDate,
    endDate: project.endDate,
    activities: project.activities.map(toActivityRecord),
  };
}

function toDomainActivity(record: ActivityRecord): Activity {
  const activityId = record._id.toHexString();
  return new Activity({
    id: activityId,
    name: record.name,
    bac: record.bac,
    startDate: record.startDate,
    endDate: record.endDate,
    progressUpdates: toProgressHistory(activityId, record.progressUpdates),
  });
}

function toProgressHistory(
  activityId: string,
  records: ProgressUpdateRecord[],
): ProgressHistory {
  const [firstUpdate, ...laterUpdates] = records.map(toDomainProgressUpdate);
  if (!firstUpdate) {
    throw new Error(`Stored activity ${activityId} has no progress updates`);
  }
  return [firstUpdate, ...laterUpdates];
}

function toDomainProgressUpdate(record: ProgressUpdateRecord): ProgressUpdate {
  return new ProgressUpdate(
    record._id.toHexString(),
    record.percentComplete,
    record.actualCost,
    record.recordedAt,
  );
}

function toActivityRecord(activity: Activity): ActivityRecord {
  return {
    _id: new Types.ObjectId(activity.id),
    name: activity.name,
    bac: activity.bac,
    startDate: activity.startDate,
    endDate: activity.endDate,
    progressUpdates: activity.progressUpdates.map(toProgressUpdateRecord),
  };
}

function toProgressUpdateRecord(update: ProgressUpdate): ProgressUpdateRecord {
  return {
    _id: new Types.ObjectId(update.id),
    percentComplete: update.percentComplete,
    actualCost: update.actualCost,
    recordedAt: update.recordedAt,
  };
}
