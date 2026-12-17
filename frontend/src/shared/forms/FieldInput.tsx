import { useState } from 'react';
import { type KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from 'react-native';

import { fieldBoxStyles } from '@/shared/forms/fieldStyles';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const NO_INNER_PADDING = 0;

type FieldInputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  isInvalid: boolean;
  keyboardType?: KeyboardTypeOptions;
  /** Label of the button that closes a numeric keyboard, shown in a bar above it on iOS. */
  closeKeyboardLabel?: string;
  /** What the box shows while it is not being edited. By default, the value itself. */
  formatWhenBlurred?: (text: string) => string;
  /** Shown at the left inside the box at all times, for example the currency `USD`. */
  leadingText?: string;
  /** Selects the whole value when the box gets focus, so what the user types replaces it. */
  selectTextOnFocus?: boolean;
};

/** The text box of `TextField` and `NumberField`. */
export function FieldInput({
  label,
  value,
  onChangeText,
  isInvalid,
  keyboardType,
  closeKeyboardLabel,
  formatWhenBlurred,
  leadingText,
  selectTextOnFocus,
}: FieldInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const shownValue = !isFocused && formatWhenBlurred ? formatWhenBlurred(value) : value;

  return (
    <View
      style={[
        fieldBoxStyles.box,
        styles.row,
        isInvalid && !isFocused && fieldBoxStyles.invalid,
        isFocused && fieldBoxStyles.focused,
      ]}
    >
      {leadingText ? (
        <Text style={styles.leadingText} importantForAccessibility="no">
          {leadingText}
        </Text>
      ) : null}
      <TextInput
        style={styles.input}
        value={shownValue}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        keyboardType={keyboardType}
        inputAccessoryViewButtonLabel={closeKeyboardLabel}
        accessibilityLabel={label}
        accessibilityHint={leadingText ? `En ${leadingText}` : undefined}
        selectTextOnFocus={selectTextOnFocus}
        cursorColor={colors.accent}
        selectionColor={colors.accent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  leadingText: {
    alignSelf: 'center',
    marginRight: spacing.md,
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
  },
  input: {
    flex: 1,
    paddingHorizontal: NO_INNER_PADDING,
    paddingVertical: NO_INNER_PADDING,
    fontSize: typography.body.fontSize,
    color: colors.text,
  },
});
