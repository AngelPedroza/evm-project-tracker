import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import type { Activity, Id } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';
import { radius, spacing } from '@/shared/theme/spacing';

import { AllActivitiesRow } from './AllActivitiesRow';

const LIST_LABEL = 'Actividades del proyecto';
const CLOSE_LABEL = 'Cerrar la lista';
const MENU_BORDER_WIDTH = 1;
const MENU_SHADOW = '0 6px 20px rgba(0, 0, 0, 0.2)';

type AllActivitiesListProps = {
  /** Already in the order the selector shows. */
  activities: Activity[];
  selectedId: Id;
  onSelect: (activityId: Id) => void;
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
  onClose,
}: AllActivitiesListProps) {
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
                daysSinceProgressUpdate={activity.daysSinceProgressUpdate}
                isSelected={activity.id === selectedId}
                onPress={() => onSelect(activity.id)}
              />
            ))}
          </ScrollView>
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
});
