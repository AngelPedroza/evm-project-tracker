import { fireEvent, render, screen } from '@testing-library/react-native';

import { ApiError } from '@/shared/api/ApiError';
import { sampleProjectDetail } from '@/shared/api/sampleData';
import type { CreatedId, ProjectDetail } from '@/shared/api/types';

import { CreateActivityScreen } from './CreateActivityScreen';

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: jest.fn(), replace: jest.fn(), dismissTo: jest.fn() }),
}));

/** Far in the future, so each calendar opens on the first day it allows, whatever today is. */
const project: ProjectDetail = {
  ...sampleProjectDetail,
  startDate: '2099-01-01',
  endDate: '2099-12-31',
  activities: [],
};
const fetchProject = () => Promise.resolve(project);

async function fillForm(budget: string) {
  await fireEvent.changeText(
    await screen.findByLabelText('Nombre de la actividad'),
    ' Capacitación de usuarios ',
  );
  await fireEvent.changeText(screen.getByLabelText('Presupuesto de la actividad'), budget);
  await fireEvent.press(screen.getByRole('button', { name: /^Fecha de inicio/ }));
  await fireEvent.press(screen.getByRole('button', { name: 'Aceptar' }));
  await fireEvent.press(screen.getByRole('button', { name: /^Fecha de fin/ }));
  await fireEvent.press(screen.getByRole('button', { name: 'Aceptar' }));
  await fireEvent.changeText(screen.getByLabelText('Avance real'), '12,5');
  await fireEvent.changeText(screen.getByLabelText('Costo real'), '1.250,5');
}

describe('CreateActivityScreen', () => {
  it('sends the activity with the numbers parsed and the dates as YYYY-MM-DD', async () => {
    const createActivity = jest.fn(() => Promise.resolve<CreatedId>({ id: 'activity-9' }));
    await render(
      <CreateActivityScreen
        projectId="project-1"
        fetchProject={fetchProject}
        createActivity={createActivity}
      />,
    );

    await fillForm('2.000');
    await fireEvent.press(screen.getByRole('button', { name: 'Crear' }));

    expect(createActivity).toHaveBeenCalledWith('project-1', {
      name: 'Capacitación de usuarios',
      bac: 2000,
      startDate: '2099-01-01',
      endDate: '2099-01-02',
      percentComplete: 12.5,
      actualCost: 1250.5,
    });
  });

  it('shows under its field the value the API rejected', async () => {
    const createActivity = jest.fn(() =>
      Promise.reject<CreatedId>(
        new ApiError(400, 'Validation failed', [
          { field: 'bac', message: 'bac must be greater than 0' },
        ]),
      ),
    );
    await render(
      <CreateActivityScreen
        projectId="project-1"
        fetchProject={fetchProject}
        createActivity={createActivity}
      />,
    );

    await fillForm('0');
    await fireEvent.press(screen.getByRole('button', { name: 'Crear' }));

    expect(await screen.findByText('El presupuesto debe ser mayor que 0.')).toBeOnTheScreen();
  });

  it('saves the first activity and leaves the form blank for another one', async () => {
    const createActivity = jest.fn(() => Promise.resolve<CreatedId>({ id: 'activity-9' }));
    await render(
      <CreateActivityScreen
        projectId="project-1"
        first="true"
        fetchProject={fetchProject}
        createActivity={createActivity}
      />,
    );

    await fillForm('2.000');
    await fireEvent.press(
      screen.getByRole('button', { name: 'Guardar y agregar otra actividad' }),
    );

    expect(createActivity).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText('Nombre de la actividad')).toHaveDisplayValue('');
    expect(
      screen.getByText('Ya guardaste 1 actividad: Capacitación de usuarios.'),
    ).toBeOnTheScreen();
  });
});
