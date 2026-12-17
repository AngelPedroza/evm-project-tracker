import { StyleSheet } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import type { GroupOption, OptionGroupAppearance } from '../components/OptionGroup';
import { OPTION_MIN_HEIGHT, OptionGroup } from '../components/OptionGroup';

const SWITCHER_LABEL = 'Columnas de la tabla';

const SEGMENT_BORDER_WIDTH = 1;

type ColumnGroupSwitcherProps = {
  groups: readonly GroupOption[];
  selectedKey: string;
  onSelect: (key: string) => void;
};

/** Segmented control that picks which group of four columns the table shows. */
export function ColumnGroupSwitcher({ groups, selectedKey, onSelect }: ColumnGroupSwitcherProps) {
  return (
    <OptionGroup
      options={groups}
      selectedKey={selectedKey}
      onSelect={onSelect}
      appearance={SEGMENT_APPEARANCE}
      accessibilityLabel={SWITCHER_LABEL}
    />
  );
}

const styles = StyleSheet.create({
  switcher: {
    flexDirection: 'row',
    gap: spacing.xxs,
    padding: spacing.xxs,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  segment: {
    flex: 1,
    minHeight: OPTION_MIN_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    borderWidth: SEGMENT_BORDER_WIDTH,
    borderColor: colors.transparent,
  },
  selectedSegment: {
    backgroundColor: colors.background,
    borderColor: colors.borderStrong,
  },
  label: {
    ...typography.status,
    color: colors.textSecondary,
  },
  selectedLabel: {
    color: colors.text,
  },
});

const SEGMENT_APPEARANCE: OptionGroupAppearance = {
  group: styles.switcher,
  option: styles.segment,
  selectedOption: styles.selectedSegment,
  label: styles.label,
  selectedLabel: styles.selectedLabel,
};
