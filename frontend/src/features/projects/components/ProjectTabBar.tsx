import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Id } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';

import { NewActivityButton } from './NewActivityButton';

const INACTIVE_LABEL_COLOR = '#606060';
const DIVIDER_COLOR = '#E5E5E5';
const HORIZONTAL_PADDING = 16;
const TAB_GAP = 24;
const TAB_MIN_HEIGHT = 48;
const LABEL_FONT_SIZE = 14;
const DIVIDER_WIDTH = 1;
const ACTIVE_INDICATOR_WIDTH = 3;

type ProjectTabBarProps = BottomTabBarProps & {
  projectId: Id;
};

/**
 * The "Resumen" and "Actividades" tabs, with the new activity button at their right.
 * It sits under the project bar, which keeps the top safe area.
 */
export function ProjectTabBar({
  state,
  descriptors,
  navigateToTab,
  projectId,
}: ProjectTabBarProps) {
  return (
    <View style={styles.bar}>
      <View accessibilityRole="tablist" style={styles.tabs}>
        {state.routes.map((route, index) => {
          const isActive = index === state.index;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              onPress={() => navigateToTab(route.key)}
              style={[styles.tab, isActive && styles.activeTab]}
            >
              <Text style={[styles.label, isActive && styles.activeLabel]}>
                {descriptors[route.key].options.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <NewActivityButton projectId={projectId} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: HORIZONTAL_PADDING,
    backgroundColor: colors.background,
    borderBottomWidth: DIVIDER_WIDTH,
    borderBottomColor: DIVIDER_COLOR,
  },
  tabs: {
    flexDirection: 'row',
    gap: TAB_GAP,
  },
  tab: {
    minHeight: TAB_MIN_HEIGHT,
    justifyContent: 'center',
    borderBottomWidth: ACTIVE_INDICATOR_WIDTH,
    borderBottomColor: colors.transparent,
  },
  activeTab: {
    borderBottomColor: colors.text,
  },
  label: {
    fontSize: LABEL_FONT_SIZE,
    fontWeight: '500',
    color: INACTIVE_LABEL_COLOR,
  },
  activeLabel: {
    color: colors.text,
  },
});
