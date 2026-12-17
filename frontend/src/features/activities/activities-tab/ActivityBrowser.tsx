import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Activity, Id } from '@/shared/api/types';
import { spacing } from '@/shared/theme/spacing';
import { Toast } from '@/shared/ui/Toast';

import { ActivityActions } from './ActivityActions';
import { ActivityDetail } from './ActivityDetail';
import { ActivitySelector } from './ActivitySelector';
import { AllActivitiesList } from './AllActivitiesList';
import { sortActivities } from './sortActivities';

/**
 * A notice sits on the detail, just above the fixed buttons: with the top padding of the
 * buttons it leaves 16 px over them, as in the design.
 */
const NOTICE_ABOVE_ACTIONS_OFFSET = spacing.xs;

type ActivityBrowserProps = {
  projectId: Id;
  activities: Activity[];
  /** The activity to show. Without it, the first one of the selector. */
  activityId?: Id;
  /** The notice a form left for the tab, or `null`. */
  notice: string | null;
  onNoticeDismiss: () => void;
};

/**
 * The selector, with the activities that ask for attention first, and under it the chosen
 * activity with its buttons fixed at the bottom. "Todas" opens the whole list over them.
 */
export function ActivityBrowser({
  projectId,
  activities,
  activityId,
  notice,
  onNoticeDismiss,
}: ActivityBrowserProps) {
  const router = useRouter();
  const [isListOpen, setIsListOpen] = useState(false);
  const sorted = sortActivities(activities);
  const selected = sorted.find((activity) => activity.id === activityId) ?? sorted[0];

  function selectActivity(nextActivityId: Id) {
    setIsListOpen(false);
    router.setParams({ activityId: nextActivityId });
  }

  return (
    <>
      <ActivitySelector
        activities={sorted}
        selectedId={selected.id}
        isListOpen={isListOpen}
        onSelect={selectActivity}
        onToggleList={() => setIsListOpen((isOpen) => !isOpen)}
      />
      <View style={styles.body}>
        <View style={styles.detail}>
          <ActivityDetail activity={selected} />
          {notice ? (
            <Toast
              message={notice}
              onDismiss={onNoticeDismiss}
              bottomOffset={NOTICE_ABOVE_ACTIONS_OFFSET}
            />
          ) : null}
        </View>
        <ActivityActions projectId={projectId} activityId={selected.id} />
        {isListOpen ? (
          <AllActivitiesList
            activities={sorted}
            selectedId={selected.id}
            onSelect={selectActivity}
            onClose={() => setIsListOpen(false)}
          />
        ) : null}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  detail: {
    flex: 1,
    overflow: 'hidden',
  },
});
