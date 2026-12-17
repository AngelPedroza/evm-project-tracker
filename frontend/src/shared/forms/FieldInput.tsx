import { useState } from 'react';
import { type KeyboardTypeOptions, StyleSheet, TextInput } from 'react-native';

import { fieldBoxStyles } from '@/shared/forms/fieldStyles';
import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

type FieldInputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  isInvalid: boolean;
  keyboardType?: KeyboardTypeOptions;
  /** What the box shows while it is not being edited. By default, the value itself. */
  formatWhenBlurred?: (text: string) => string;
};

/** The text box of `TextField` and `NumberField`. */
export function FieldInput({
  label,
  value,
  onChangeText,
  isInvalid,
  keyboardType,
  formatWhenBlurred,
}: FieldInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const shownValue = !isFocused && formatWhenBlurred ? formatWhenBlurred(value) : value;

  return (
    <TextInput
      style={[
        fieldBoxStyles.box,
        styles.input,
        isInvalid && !isFocused && fieldBoxStyles.invalid,
        isFocused && fieldBoxStyles.focused,
      ]}
      value={shownValue}
      onChangeText={onChangeText}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      keyboardType={keyboardType}
      accessibilityLabel={label}
      cursorColor={colors.accent}
      selectionColor={colors.accent}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    fontSize: typography.body.fontSize,
    color: colors.text,
  },
});
