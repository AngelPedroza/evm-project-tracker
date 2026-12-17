import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { Activity, Id } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { AllActivitiesRow } from './AllActivitiesRow';
import { ClockIcon } from './ClockIcon';
import { PlusIcon } from './PlusIcon';

const LIST_LABEL = 'Actividades del proyecto';
const CLOSE_LABEL = 'Cerrar la lista';
/** The number of days is not written: the API decides when an activity is stale. */
const STALE_KEY_TEXT = 'En curso y sin actualizar hace varios días.';
const NEW_ACTIVITY_LABEL = 'Nueva actividad';
const NEW_ACTIVITY_MIN_HEIGHT = 52;
const MENU_BORDER_WIDTH = 1;
const MENU_SHADOW = '0 6px 20px rgba(0, 0, 0, 0.2)';

type AllActivitiesListProps = {
  /** Already in the order the selector shows. */
  activities: Activity[];
  selectedId: Id;
  onSelect: (activityId: Id) => void;
  onCreate: () => void;
  onClose: () => void;
};

/**
 * Menu under the selector with every activity, its status and how long since its
 * last update. It does not dim the screen; a tap outside closes it.
 */
export function AllActivitiesList({
  activities,
  selectedId,
  onSelect,
  onCreate,
  onClose,
}: AllActivitiesListProps) {
  const hasStaleActivities = activities.some((activity) => activity.isStale);

  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable
        style={StyleSheet.absoluteFill}
        accessibilityRole="button"
        accessibilityLabel={CLOSE_LABEL}
        onPress={onClose}
      />
      <View style={styles.frame}>
        <View style={styles.menu} accessibilityRole="menu" accessibilityLabel={LIST_LABEL}>
          <ScrollView style={styles.rows}>
            {activities.map((activity) => (
              <AllActivitiesRow
                key={activity.id}
                name={activity.name}
                status={activity.status}
                isStale={activity.isStale}
                daysSinceProgressUpdate={activity.daysSinceProgressUpdate}
                isSelected={activity.id === selectedId}
                onPress={() => onSelect(activity.id)}
              />
            ))}
          </ScrollView>
          {hasStaleActivities ? (
            <View style={styles.staleKey}>
              <ClockIcon color={colors.textSecondary} />
              <Text style={styles.staleKeyText}>{STALE_KEY_TEXT}</Text>
            </View>
          ) : null}
          <Pressable style={styles.newActivity} accessibilityRole="menuitem" onPress={onCreate}>
            <PlusIcon />
            <Text style={styles.newActivityLabel}>{NEW_ACTIVITY_LABEL}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.xl,
    right: spacing.xl,
    bottom: spacing.xl,
    pointerEvents: 'box-none',
  },
  menu: {
    flexShrink: 1,
    padding: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: MENU_BORDER_WIDTH,
    borderColor: colors.border,
    backgroundColor: colors.background,
    boxShadow: MENU_SHADOW,
  },
  rows: {
    flexGrow: 0,
    flexShrink: 1,
  },
  staleKey: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  staleKeyText: {
    ...typography.caption,
    flexShrink: 1,
    color: colors.textSecondary,
  },
  newActivity: {
    minHeight: NEW_ACTIVITY_MIN_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.xs,
    paddingHorizontal: spacing.lg,
    borderTopWidth: MENU_BORDER_WIDTH,
    borderTopColor: colors.border,
  },
  newActivityLabel: {
    ...typography.button,
    color: colors.text,
  },
});
