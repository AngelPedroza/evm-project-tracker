import { ProgressUpdate } from '../../../../src/projects/domain/progress-update.js';

describe('ProgressUpdate', () => {
  it('keeps its id and date when it is corrected', () => {
    const recordedAt = new Date('2026-03-10T14:30:00.000Z');
    const update = new ProgressUpdate('update-1', 40, 1200, recordedAt);

    const corrected = update.corrected(45, 1500);

    expect(corrected).not.toBe(update);
    expect(corrected.id).toBe('update-1');
    expect(corrected.recordedAt).toBe(recordedAt);
    expect(corrected.percentComplete).toBe(45);
    expect(corrected.actualCost).toBe(1500);
    expect(update.percentComplete).toBe(40);
  });
});
