import { Tabs, useLocalSearchParams } from 'expo-router';

import { ProjectFrame, ProjectTabBar } from '@/features/projects';

const SUMMARY_TAB_TITLE = 'Resumen';
const ACTIVITIES_TAB_TITLE = 'Actividades';

export default function ProjectTabsLayout() {
  const { projectId } = useLocalSearchParams<{ projectId: string }>();

  return (
    <ProjectFrame projectId={projectId}>
      <Tabs
        tabBar={(props) => <ProjectTabBar {...props} projectId={projectId} />}
        screenOptions={{ headerShown: false, tabBarPosition: 'top' }}
      >
        <Tabs.Screen name="index" options={{ title: SUMMARY_TAB_TITLE }} />
        <Tabs.Screen name="activities" options={{ title: ACTIVITIES_TAB_TITLE }} />
      </Tabs>
    </ProjectFrame>
  );
}
