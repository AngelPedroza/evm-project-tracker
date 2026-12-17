import { FieldFrame } from '@/shared/forms/FieldFrame';
import { FieldInput } from '@/shared/forms/FieldInput';

type TextFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  /** Shown under the field, with a red line under the box. */
  error?: string;
  helpText?: string;
};

export function TextField({ label, value, onChangeText, error, helpText }: TextFieldProps) {
  return (
    <FieldFrame label={label} error={error} helpText={helpText}>
      <FieldInput
        label={label}
        value={value}
        onChangeText={onChangeText}
        isInvalid={Boolean(error)}
      />
    </FieldFrame>
  );
}
