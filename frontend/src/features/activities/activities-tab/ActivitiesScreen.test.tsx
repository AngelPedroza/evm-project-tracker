import { render, screen } from '@testing-library/react-native';

import { sampleProjectDetail } from '@/shared/api/sampleData';
import type { ProjectDetail } from '@/shared/api/types';

import { ActivitiesScreen } from './ActivitiesScreen';

const [finishedActivity, behindActivity] = sampleProjectDetail.activities;

const projectWithTwoActivities: ProjectDetail = {
  ...sampleProjectDetail,
  activities: [
    {
      ...finishedActivity,
      name: 'Diseño de interfaz',
      status: { cost: 'UNDER_BUDGET', schedule: 'ON_SCHEDULE' },
      daysSinceProgressUpdate: 16,
    },
    {
      ...behindActivity,
      name: 'API de proyectos',
      status: { cost: 'OVER_BUDGET', schedule: 'BEHIND' },
      daysSinceProgressUpdate: 2,
    },
  ],
};

const projectWithoutActivities: ProjectDetail = { ...sampleProjectDetail, activities: [] };

describe('ActivitiesScreen', () => {
  it('shows first the activity with problems, with its status', async () => {
    const fetchProject = () => Promise.resolve(projectWithTwoActivities);

    await render(<ActivitiesScreen projectId="project-1" fetchProject={fetchProject} />);

    expect(await screen.findByText('API de proyectos')).toBeOnTheScreen();
    expect(screen.getByText('Sobre presupuesto y atrasada')).toBeOnTheScreen();
  });

  it('invites to create the first activity when the project has none', async () => {
    const fetchProject = () => Promise.resolve(projectWithoutActivities);

    await render(<ActivitiesScreen projectId="project-1" fetchProject={fetchProject} />);

    expect(await screen.findByText('Aún no hay actividades')).toBeOnTheScreen();
    expect(screen.getByText('Nueva actividad')).toBeOnTheScreen();
  });
});
