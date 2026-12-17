import type { ProgressInput } from '@/shared/api/types';

import type { ProgressValues } from './readProgressInput';

/** The progress fields filled with the activity's last recorded values: `46.5` → `'46.5'`. */
export function progressFieldValues({
  percentComplete,
  actualCost,
}: ProgressInput): ProgressValues {
  return {
    percentComplete: String(percentComplete),
    actualCost: String(actualCost),
  };
}
