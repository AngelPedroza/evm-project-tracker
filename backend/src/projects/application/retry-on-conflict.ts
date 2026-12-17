import { ConcurrencyConflict } from './errors.js';

export async function retryOnConflict<T>(
  operation: () => Promise<T>,
  maxAttempts: number,
): Promise<T> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      const canRetry =
        error instanceof ConcurrencyConflict && attempt < maxAttempts;
      if (!canRetry) {
        throw error;
      }
    }
  }
}
