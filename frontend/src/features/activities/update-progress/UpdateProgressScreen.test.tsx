import { fireEvent, render, screen } from '@testing-library/react-native';

import { sampleProjectDetail } from '@/shared/api/sampleData';
import type { CreatedId } from '@/shared/api/types';

import { UpdateProgressScreen } from './UpdateProgressScreen';

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: jest.fn(), dismissTo: jest.fn() }),
}));

/** "API de proyectos": 40% complete, $6.000 spent. */
const activity = sampleProjectDetail.activities[1];
const fetchProject = () => Promise.resolve(sampleProjectDetail);

describe('UpdateProgressScreen', () => {
  it('records the new progress and cost as numbers', async () => {
    const addProgressUpdate = jest.fn(() => Promise.resolve<CreatedId>({ id: 'update-8' }));
    await render(
      <UpdateProgressScreen
        projectId="project-1"
        activityId={activity.id}
        fetchProject={fetchProject}
        addProgressUpdate={addProgressUpdate}
      />,
    );

    await fireEvent.changeText(await screen.findByLabelText('Avance real'), '60');
    await fireEvent.changeText(screen.getByLabelText('Costo real'), '7.000');
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar' }));

    expect(addProgressUpdate).toHaveBeenCalledWith('project-1', activity.id, {
      percentComplete: 60,
      actualCost: 7000,
    });
  });
});
