import { StyleSheet } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import type { GroupOption, OptionGroupAppearance } from './OptionGroup';
import { OPTION_MIN_HEIGHT, OptionGroup } from './OptionGroup';

type ViewSelectorProps = {
  options: readonly GroupOption[];
  selectedKey: string;
  onSelect: (key: string) => void;
};

/** Chips that pick the view of the summary. */
export function ViewSelector({ options, selectedKey, onSelect }: ViewSelectorProps) {
  return (
    <OptionGroup
      options={options}
      selectedKey={selectedKey}
      onSelect={onSelect}
      appearance={CHIP_APPEARANCE}
    />
  );
}

const styles = StyleSheet.create({
  selector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  chip: {
    minHeight: OPTION_MIN_HEIGHT,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  selectedChip: {
    backgroundColor: colors.surfaceInverse,
  },
  label: {
    ...typography.textButton,
    color: colors.text,
  },
  selectedLabel: {
    color: colors.textOnInverse,
  },
});

const CHIP_APPEARANCE: OptionGroupAppearance = {
  group: styles.selector,
  option: styles.chip,
  selectedOption: styles.selectedChip,
  label: styles.label,
  selectedLabel: styles.selectedLabel,
};
