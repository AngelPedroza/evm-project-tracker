import { FieldFrame } from '@/shared/forms/FieldFrame';
import { FieldInput } from '@/shared/forms/FieldInput';
import { formatNumberText } from '@/shared/forms/formatNumberText';
import { acceptNumberText } from '@/shared/forms/acceptNumberText';

const NUMBER_KEYBOARD = 'decimal-pad';
/** The numeric keyboard of iOS has no key to close it: this adds a bar with one. */
const CLOSE_KEYBOARD_LABEL = 'Listo';

type NumberFieldProps = {
  label: string;
  /** Digits with at most one decimal point. The form reads the number with `parseNumber`. */
  value: string;
  onChangeText: (text: string) => void;
  /** Shown under the field, with a red line under the box. */
  error?: string;
  helpText?: string;
  /** Written before the number when the field is not being edited, for example `$`. */
  prefix?: string;
  /** Written after the number when the field is not being edited, for example `%`. */
  suffix?: string;
  /** Shown at the left inside the box at all times, for example the currency `USD`. */
  leadingText?: string;
  /** The largest number the field takes: a keystroke that goes above it is ignored. */
  maxValue?: number;
};

/**
 * Takes only digits and one decimal point. While editing it shows what the user types
 * (`5000.5`); after, the formatted value (`5.000,5`).
 */
export function NumberField({
  label,
  value,
  onChangeText,
  error,
  helpText,
  prefix,
  suffix,
  leadingText,
  maxValue,
}: NumberFieldProps) {
  const changeText = (text: string) => {
    const accepted = acceptNumberText(text, maxValue);
    if (accepted !== null) {
      onChangeText(accepted);
    }
  };

  return (
    <FieldFrame label={label} error={error} helpText={helpText}>
      <FieldInput
        label={label}
        value={value}
        onChangeText={changeText}
        isInvalid={Boolean(error)}
        keyboardType={NUMBER_KEYBOARD}
        closeKeyboardLabel={CLOSE_KEYBOARD_LABEL}
        formatWhenBlurred={(text) => formatNumberText(text, { prefix, suffix })}
        leadingText={leadingText}
        selectTextOnFocus
      />
    </FieldFrame>
  );
}
