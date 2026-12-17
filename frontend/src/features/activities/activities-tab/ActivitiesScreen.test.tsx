import { render, screen } from '@testing-library/react-native';

import { ActivitiesScreen } from './ActivitiesScreen';

describe('ActivitiesScreen', () => {
  it('shows the params it received', async () => {
    await render(<ActivitiesScreen projectId="project-1" activityId="activity-2" />);

    expect(screen.getByText('Actividades')).toBeOnTheScreen();
    expect(screen.getByText('projectId: project-1')).toBeOnTheScreen();
    expect(screen.getByText('activityId: activity-2')).toBeOnTheScreen();
  });
});
