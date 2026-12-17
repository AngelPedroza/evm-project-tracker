import { fireEvent, render, screen } from '@testing-library/react-native';

import { sampleProjectDetail } from '@/shared/api/sampleData';

import { EditProjectScreen } from './EditProjectScreen';

const mockRouter = { back: jest.fn(), dismissTo: jest.fn() };

jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  useRouter: () => mockRouter,
}));

describe('EditProjectScreen', () => {
  it('fills the form with the project and saves the new name', async () => {
    const fetchProject = jest.fn(() => Promise.resolve(sampleProjectDetail));
    const updateProject = jest.fn(() => Promise.resolve());
    await render(
      <EditProjectScreen
        projectId={sampleProjectDetail.id}
        fetchProject={fetchProject}
        saveProject={updateProject}
      />,
    );

    const nameField = await screen.findByLabelText('Nombre del proyecto');
    expect(nameField).toHaveDisplayValue('Portal de clientes');
    expect(screen.getByText('1 nov 2026')).toBeOnTheScreen();
    expect(screen.getByText('30 ene 2027')).toBeOnTheScreen();

    await fireEvent.changeText(nameField, 'Portal de clientes 2.0');
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar' }));

    expect(updateProject).toHaveBeenCalledWith(sampleProjectDetail.id, {
      name: 'Portal de clientes 2.0',
      startDate: '2026-11-01',
      endDate: '2027-01-30',
    });
    expect(mockRouter.back).toHaveBeenCalledTimes(1);
  });
});
