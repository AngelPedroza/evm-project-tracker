import { FieldFrame } from '@/shared/forms/FieldFrame';
import { FieldInput } from '@/shared/forms/FieldInput';
import { formatNumberText } from '@/shared/forms/formatNumberText';

const NUMBER_KEYBOARD = 'decimal-pad';
/** The numeric keyboard of iOS has no key to close it: this adds a bar with one. */
const CLOSE_KEYBOARD_LABEL = 'Listo';

type NumberFieldProps = {
  label: string;
  /** The text as the user typed it. The form reads the number with `parseNumber`. */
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
};

/** While editing it shows what the user types (`5000`); after, the formatted value (`$5.000`). */
export function NumberField({
  label,
  value,
  onChangeText,
  error,
  helpText,
  prefix,
  suffix,
  leadingText,
}: NumberFieldProps) {
  return (
    <FieldFrame label={label} error={error} helpText={helpText}>
      <FieldInput
        label={label}
        value={value}
        onChangeText={onChangeText}
        isInvalid={Boolean(error)}
        keyboardType={NUMBER_KEYBOARD}
        closeKeyboardLabel={CLOSE_KEYBOARD_LABEL}
        formatWhenBlurred={(text) => formatNumberText(text, { prefix, suffix })}
        leadingText={leadingText}
      />
    </FieldFrame>
  );
}
