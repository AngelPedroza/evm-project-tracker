import { Tabs } from 'expo-router';

import { ProjectTabBar } from '@/features/projects';

const SUMMARY_TAB_TITLE = 'Resumen';
const ACTIVITIES_TAB_TITLE = 'Actividades';

export default function ProjectTabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <ProjectTabBar {...props} />}
      screenOptions={{ headerShown: false, tabBarPosition: 'top' }}
    >
      <Tabs.Screen name="index" options={{ title: SUMMARY_TAB_TITLE }} />
      <Tabs.Screen name="activities" options={{ title: ACTIVITIES_TAB_TITLE }} />
    </Tabs>
  );
}
