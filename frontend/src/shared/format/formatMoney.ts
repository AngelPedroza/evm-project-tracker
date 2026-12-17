import { formatDecimal, MINUS_SIGN } from '@/shared/format/formatDecimal';
import { NOT_AVAILABLE_TEXT } from '@/shared/format/notAvailable';

export const CURRENCY_SYMBOL = '$';
/** The app's only currency. The API stores and returns amounts as plain numbers in US dollars. */
export const CURRENCY_CODE = 'USD';

const MONEY_FRACTION_DIGITS = 0;
const PLUS_SIGN = '+';
const NO_SIGN = '';

type FormatMoneyOptions = {
  /** Variances (CV, SV, VAC) show a `+` in front of positive amounts. */
  showPositiveSign?: boolean;
};

function signFor(value: number, amount: number, showPositiveSign: boolean): string {
  if (amount === 0) {
    return NO_SIGN;
  }
  if (value < 0) {
    return MINUS_SIGN;
  }
  return showPositiveSign ? PLUS_SIGN : NO_SIGN;
}

export function formatMoney(
  value: number | null,
  { showPositiveSign = false }: FormatMoneyOptions = {},
): string {
  if (value === null) {
    return NOT_AVAILABLE_TEXT;
  }

  const amount = Math.round(Math.abs(value));
  const sign = signFor(value, amount, showPositiveSign);
  return `${sign}${CURRENCY_SYMBOL}${formatDecimal(amount, MONEY_FRACTION_DIGITS)}`;
}
