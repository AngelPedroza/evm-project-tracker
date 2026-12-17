import { describe, expect, it, vi } from 'vitest';
import { ConcurrencyConflict } from './errors.js';
import { retryOnConflict } from './retry-on-conflict.js';

const PROJECT_ID = 'project-1';
const MAX_ATTEMPTS = 3;
const RESULT = 'saved';

describe('retryOnConflict', () => {
  it('succeeds on the second attempt after one conflict', async () => {
    const operation = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new ConcurrencyConflict(PROJECT_ID))
      .mockResolvedValueOnce(RESULT);

    await expect(retryOnConflict(operation, MAX_ATTEMPTS)).resolves.toBe(
      RESULT,
    );
    expect(operation).toHaveBeenCalledTimes(2);
  });

  it('rethrows the conflict after the maximum number of attempts', async () => {
    const operation = vi
      .fn<() => Promise<string>>()
      .mockRejectedValue(new ConcurrencyConflict(PROJECT_ID));

    await expect(
      retryOnConflict(operation, MAX_ATTEMPTS),
    ).rejects.toBeInstanceOf(ConcurrencyConflict);
    expect(operation).toHaveBeenCalledTimes(MAX_ATTEMPTS);
  });

  it('rethrows any other error without retrying', async () => {
    const failure = new Error('database is down');
    const operation = vi.fn<() => Promise<string>>().mockRejectedValue(failure);

    await expect(retryOnConflict(operation, MAX_ATTEMPTS)).rejects.toBe(
      failure,
    );
    expect(operation).toHaveBeenCalledTimes(1);
  });
});
