import { fireEvent, render, screen } from '@testing-library/react-native';

import { sampleProjectDetail } from '@/shared/api/sampleData';

import { EditActivityScreen } from './EditActivityScreen';

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: jest.fn(), dismissTo: jest.fn() }),
}));

/** "API de proyectos": its last progress update says 40% complete and $6.000 spent. */
const activity = sampleProjectDetail.activities[1];
const fetchProject = () => Promise.resolve(sampleProjectDetail);

function fakeWrites() {
  return {
    renameActivity: jest.fn(() => Promise.resolve()),
    correctProgressUpdate: jest.fn(() => Promise.resolve()),
    deleteActivity: jest.fn(() => Promise.resolve()),
  };
}

async function renderEditActivity(writes: ReturnType<typeof fakeWrites>) {
  await render(
    <EditActivityScreen
      projectId="project-1"
      activityId={activity.id}
      fetchProject={fetchProject}
      {...writes}
    />,
  );
}

describe('EditActivityScreen', () => {
  it('only renames the activity when only the name changed', async () => {
    const writes = fakeWrites();
    await renderEditActivity(writes);

    await fireEvent.changeText(
      await screen.findByLabelText('Nombre de la actividad'),
      'API de proyectos y actividades',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar' }));

    expect(writes.renameActivity).toHaveBeenCalledWith('project-1', activity.id, {
      name: 'API de proyectos y actividades',
    });
    expect(writes.correctProgressUpdate).not.toHaveBeenCalled();
  });

  it('only corrects the last progress update when only the cost changed', async () => {
    const writes = fakeWrites();
    await renderEditActivity(writes);

    await fireEvent.changeText(await screen.findByLabelText('Costo real'), '5.000');
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar' }));

    expect(writes.correctProgressUpdate).toHaveBeenCalledWith(
      'project-1',
      activity.id,
      activity.lastProgressUpdateId,
      { percentComplete: 40, actualCost: 5000 },
    );
    expect(writes.renameActivity).not.toHaveBeenCalled();
  });

  it('deletes the activity once the user confirms', async () => {
    const writes = fakeWrites();
    await renderEditActivity(writes);

    await fireEvent.press(await screen.findByRole('button', { name: 'Eliminar actividad' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Eliminar' }));

    expect(writes.deleteActivity).toHaveBeenCalledWith('project-1', activity.id);
  });
});
