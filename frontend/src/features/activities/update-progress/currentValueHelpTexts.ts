import { CURRENCY_SYMBOL } from '@/shared/format/formatMoney';
import { PERCENT_SYMBOL } from '@/shared/format/formatPercent';
import { formatNumberText } from '@/shared/forms/formatNumberText';

import type { ProgressValues } from '../components/readProgressInput';

/** Under each field, the value it had before, to compare while typing. */
export function currentValueHelpTexts(current: ProgressValues): ProgressValues {
  const percent = formatNumberText(current.percentComplete, { suffix: PERCENT_SYMBOL });
  const cost = formatNumberText(current.actualCost, { prefix: CURRENCY_SYMBOL });
  return {
    percentComplete: `Valor actual: ${percent}. De 0 a 100, lo completado hasta hoy.`,
    actualCost: `Valor actual: ${cost}. Es el total gastado hasta hoy, no solo lo nuevo.`,
  };
}
