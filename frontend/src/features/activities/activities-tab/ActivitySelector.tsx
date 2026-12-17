import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { Activity, Id } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { ActivityChip, CHIP_HEIGHT, CHIP_TOUCH_SLOP } from './ActivityChip';
import { ChevronDownIcon } from './ChevronDownIcon';
import { useScrollToSelectedChip } from './useScrollToSelectedChip';

const SELECTOR_LABEL = 'Actividad';
const ALL_BUTTON_BORDER_WIDTH = 1;

type ActivitySelectorProps = {
  /** Already in the order the selector shows. */
  activities: Activity[];
  selectedId: Id;
  isListOpen: boolean;
  onSelect: (activityId: Id) => void;
  onToggleList: () => void;
};

export function ActivitySelector({
  activities,
  selectedId,
  isListOpen,
  onSelect,
  onToggleList,
}: ActivitySelectorProps) {
  const { scrollRef, handleChipLayout } = useScrollToSelectedChip(selectedId);

  return (
    <View style={styles.selector}>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.chips}
        accessibilityLabel={SELECTOR_LABEL}
      >
        {activities.map((activity) => (
          <ActivityChip
            key={activity.id}
            name={activity.name}
            status={activity.status}
            isSelected={activity.id === selectedId}
            onPress={() => onSelect(activity.id)}
            onLayout={(event) => handleChipLayout(activity.id, event)}
          />
        ))}
      </ScrollView>
      <Pressable
        style={styles.allButton}
        accessibilityRole="button"
        accessibilityState={{ expanded: isListOpen }}
        hitSlop={CHIP_TOUCH_SLOP}
        onPress={onToggleList}
      >
        <Text style={styles.allLabel}>{`Todas (${activities.length})`}</Text>
        <ChevronDownIcon />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xs,
    paddingHorizontal: spacing.xl,
  },
  scroll: {
    flex: 1,
  },
  chips: {
    gap: spacing.md,
  },
  allButton: {
    minHeight: CHIP_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: ALL_BUTTON_BORDER_WIDTH,
    borderColor: colors.borderStrong,
    backgroundColor: colors.background,
  },
  allLabel: {
    ...typography.textButton,
    color: colors.text,
  },
});
