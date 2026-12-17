import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { MIN_TOUCH_TARGET, radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { ALL_PROJECTS, PROJECT_FILTERS } from './filterProjects';
import type { ProjectCountByFilter, ProjectFilter } from './filterProjects';

const FILTERS_LABEL = 'Filtrar por estado';

const FILTER_LABELS: Record<ProjectFilter, string> = {
  [ALL_PROJECTS]: 'Todos',
  WITH_ALERTS: 'Con alertas',
  ON_TRACK: 'En buen estado',
  NO_DATA: 'Sin datos',
};

const CHIP_HEIGHT = 32;
const CHIP_HIT_SLOP = (MIN_TOUCH_TARGET - CHIP_HEIGHT) / 2;

type ProjectFiltersProps = {
  selected: ProjectFilter;
  counts: ProjectCountByFilter;
  onSelect: (filter: ProjectFilter) => void;
};

export function ProjectFilters({ selected, counts, onSelect }: ProjectFiltersProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      accessibilityLabel={FILTERS_LABEL}
      style={styles.row}
      contentContainerStyle={styles.chips}
    >
      {PROJECT_FILTERS.map((filter) => {
        const isSelected = filter === selected;

        return (
          <Pressable
            key={filter}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            hitSlop={{ top: CHIP_HIT_SLOP, bottom: CHIP_HIT_SLOP }}
            onPress={() => onSelect(filter)}
            style={[styles.chip, isSelected && styles.selectedChip]}
          >
            <Text style={[styles.chipLabel, isSelected && styles.selectedChipLabel]}>
              {`${FILTER_LABELS[filter]} ${counts[filter]}`}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexGrow: 0,
    marginHorizontal: -spacing.xl,
  },
  chips: {
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  chip: {
    minHeight: CHIP_HEIGHT,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  selectedChip: {
    backgroundColor: colors.surfaceInverse,
  },
  chipLabel: {
    ...typography.textButton,
    color: colors.text,
  },
  selectedChipLabel: {
    color: colors.textOnInverse,
  },
});
