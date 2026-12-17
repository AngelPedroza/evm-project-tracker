import type { Metrics } from '@/shared/api/types';

const INTRO = 'N/A significa que el indicador no se puede calcular.';
const CPI_REASON = 'CPI: el costo real es $0.';
const SPI_REASON = 'SPI: el valor planificado a hoy es $0.';
const EAC_ZERO_CPI_REASON = 'EAC y VAC: el CPI es 0, y no se puede dividir entre 0.';
const EAC_MISSING_CPI_REASON = 'EAC y VAC: dependen del CPI.';
const SENTENCE_SEPARATOR = ' ';

type IndicatorsThatCanBeMissing = Pick<Metrics, 'cpi' | 'spi' | 'eac'>;

function eacReason({ cpi, eac }: Pick<Metrics, 'cpi' | 'eac'>): string | null {
  if (eac !== null) {
    return null;
  }
  return cpi === null ? EAC_MISSING_CPI_REASON : EAC_ZERO_CPI_REASON;
}

/**
 * Explains why each N/A indicator is missing, reading only which values the API
 * returned as `null`. Returns `null` when every indicator is available.
 */
export function notAvailableNote({ cpi, spi, eac }: IndicatorsThatCanBeMissing): string | null {
  const reasons = [
    cpi === null ? CPI_REASON : null,
    spi === null ? SPI_REASON : null,
    eacReason({ cpi, eac }),
  ].filter((reason): reason is string => reason !== null);

  return reasons.length === 0 ? null : [INTRO, ...reasons].join(SENTENCE_SEPARATOR);
}
