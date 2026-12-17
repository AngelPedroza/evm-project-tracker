import { fireEvent, render, screen } from '@testing-library/react-native';

import { DeleteProjectDialog } from './DeleteProjectDialog';

const mockRouter = { dismissTo: jest.fn() };

jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  useRouter: () => mockRouter,
}));

const doNothing = () => undefined;

describe('DeleteProjectDialog', () => {
  it('deletes the project when the user confirms and goes back to the list', async () => {
    const deleteProject = jest.fn(() => Promise.resolve());
    await render(
      <DeleteProjectDialog
        visible
        projectId="project-1"
        projectName="Portal de clientes"
        activityCount={4}
        onCancel={doNothing}
        onFailed={doNothing}
        removeProject={deleteProject}
      />,
    );
    expect(screen.getByText('¿Eliminar «Portal de clientes»?')).toBeOnTheScreen();
    expect(
      screen.getByText(
        'También se eliminarán sus 4 actividades. Esta acción no se puede deshacer.',
      ),
    ).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Eliminar' }));

    expect(deleteProject).toHaveBeenCalledWith('project-1');
    expect(mockRouter.dismissTo).toHaveBeenCalledWith('/');
  });
});
