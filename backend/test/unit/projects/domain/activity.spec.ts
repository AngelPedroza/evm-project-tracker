import { Activity } from '../../../../src/projects/domain/activity.js';
import {
  InvalidDateRange,
  NotLatestProgressUpdate,
  ProgressUpdateNotFound,
} from '../../../../src/projects/domain/errors.js';
import { ProgressUpdate } from '../../../../src/projects/domain/progress-update.js';

const START_DATE = new Date('2026-03-01T00:00:00.000Z');
const END_DATE = new Date('2026-03-31T00:00:00.000Z');
const FIRST_RECORDED_AT = new Date('2026-03-01T09:00:00.000Z');
const SECOND_RECORDED_AT = new Date('2026-03-10T09:00:00.000Z');

function buildActivity(): Activity {
  return new Activity({
    id: 'activity-1',
    name: 'Design',
    bac: 10000,
    startDate: START_DATE,
    endDate: END_DATE,
    progressUpdates: [
      new ProgressUpdate('update-1', 0, 0, FIRST_RECORDED_AT),
      new ProgressUpdate('update-2', 40, 3500, SECOND_RECORDED_AT),
    ],
  });
}

describe('Activity', () => {
  it('uses its last progress update as the current progress', () => {
    const activity = buildActivity();

    activity.recordProgress(
      new ProgressUpdate(
        'update-3',
        60,
        5000,
        new Date('2026-03-15T09:00:00.000Z'),
      ),
    );

    expect(activity.progressUpdates).toHaveLength(3);
    expect(activity.currentProgress.id).toBe('update-3');
    expect(activity.currentProgress.percentComplete).toBe(60);
  });

  it('rejects an end date that is not after the start date', () => {
    expect(
      () =>
        new Activity({
          id: 'activity-1',
          name: 'Design',
          bac: 10000,
          startDate: START_DATE,
          endDate: START_DATE,
          progressUpdates: [
            new ProgressUpdate('update-1', 0, 0, FIRST_RECORDED_AT),
          ],
        }),
    ).toThrow(InvalidDateRange);
  });

  it('changes its name when it is renamed', () => {
    const activity = buildActivity();

    activity.rename('Detailed design');

    expect(activity.name).toBe('Detailed design');
  });

  it('corrects the last progress update keeping its id and date', () => {
    const activity = buildActivity();

    activity.correctLastProgress('update-2', 45, 3800);

    expect(activity.progressUpdates).toHaveLength(2);
    expect(activity.currentProgress.id).toBe('update-2');
    expect(activity.currentProgress.recordedAt).toBe(SECOND_RECORDED_AT);
    expect(activity.currentProgress.percentComplete).toBe(45);
    expect(activity.currentProgress.actualCost).toBe(3800);
  });

  it('rejects correcting a progress update that is not the last one', () => {
    const activity = buildActivity();

    expect(() => activity.correctLastProgress('update-1', 10, 500)).toThrow(
      NotLatestProgressUpdate,
    );
  });

  it('rejects correcting a progress update it does not have', () => {
    const activity = buildActivity();

    expect(() => activity.correctLastProgress('update-9', 10, 500)).toThrow(
      ProgressUpdateNotFound,
    );
  });
});
