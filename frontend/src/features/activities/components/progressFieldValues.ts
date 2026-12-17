import type { ProgressInput } from '@/shared/api/types';
import { DECIMAL_SEPARATOR } from '@/shared/format/formatDecimal';

import type { ProgressValues } from './readProgressInput';

const JAVASCRIPT_DECIMAL_POINT = '.';

/** A number as a field would hold it if the user typed it: `46.5` → `46,5`. */
function toFieldText(value: number): string {
  return String(value).replace(JAVASCRIPT_DECIMAL_POINT, DECIMAL_SEPARATOR);
}

/** The progress fields filled with the activity's last recorded values. */
export function progressFieldValues({
  percentComplete,
  actualCost,
}: ProgressInput): ProgressValues {
  return {
    percentComplete: toFieldText(percentComplete),
    actualCost: toFieldText(actualCost),
  };
}
