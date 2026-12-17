/**
 * Scale of the CPI and SPI meters: it goes from 0 to 2, so the threshold 1 sits
 * in the middle. It only places marks on the bar; the state of the index comes
 * from the API.
 */

export const INDEX_THRESHOLD = 1;

const INDEX_METER_MAX = 2;
const EMPTY_PERCENT = 0;
const FULL_PERCENT = 100;

/** Position of an index on the meter, from 0% to 100% of its width. */
export function indexMeterPercent(value: number): number {
  const percent = (value / INDEX_METER_MAX) * FULL_PERCENT;
  return Math.min(FULL_PERCENT, Math.max(EMPTY_PERCENT, percent));
}

export const THRESHOLD_PERCENT = indexMeterPercent(INDEX_THRESHOLD);
