import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Id, ProjectSummary } from '@/shared/api/types';
import { formatIndex } from '@/shared/format/formatIndex';
import { formatMoney } from '@/shared/format/formatMoney';
import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';
import { StatusBadge } from '@/shared/ui/StatusBadge';

const CPI_LABEL = 'CPI';
const SPI_LABEL = 'SPI';
const EAC_LABEL = 'EAC';
const CARD_BORDER_WIDTH = 1;

type ProjectCardProps = {
  project: ProjectSummary;
  onOpen: (projectId: Id) => void;
};

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { cost, schedule } = project.status;
  // Cost and schedule only match when neither is available: one badge says it.
  const statuses = cost === schedule ? [cost] : [cost, schedule];
  const figures = [
    { label: CPI_LABEL, value: formatIndex(project.cpi) },
    { label: SPI_LABEL, value: formatIndex(project.spi) },
    { label: EAC_LABEL, value: formatMoney(project.eac) },
  ];

  return (
    <Pressable style={styles.card} accessibilityRole="button" onPress={() => onOpen(project.id)}>
      <View style={styles.heading}>
        <Text style={styles.name}>{project.name}</Text>
        <View style={styles.statuses}>
          {statuses.map((status) => (
            <StatusBadge key={status} status={status} />
          ))}
        </View>
      </View>
      <View style={styles.figures}>
        {figures.map(({ label, value }) => (
          <View key={label} style={styles.figure}>
            <Text style={styles.figureLabel}>{label}</Text>
            <Text style={styles.figureValue}>{value}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.lg,
    padding: spacing.xl,
    borderWidth: CARD_BORDER_WIDTH,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
  },
  heading: {
    gap: spacing.xs,
  },
  name: {
    ...typography.sectionTitle,
    color: colors.text,
  },
  statuses: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: spacing.lg,
    rowGap: spacing.xs,
  },
  figures: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  figure: {
    flex: 1,
    gap: spacing.xxs,
  },
  figureLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  figureValue: {
    ...typography.numberSmall,
    color: colors.text,
  },
});
