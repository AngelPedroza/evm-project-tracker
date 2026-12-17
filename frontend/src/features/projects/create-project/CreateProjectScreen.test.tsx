import { fireEvent, render, screen } from '@testing-library/react-native';

import { ApiError } from '@/shared/api/ApiError';

import { CreateProjectScreen } from './CreateProjectScreen';

const mockRouter = { replace: jest.fn(), back: jest.fn() };

jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  useRouter: () => mockRouter,
}));

/** The calendar opens on today, so the test fixes the day: 16 dic 2026. */
const TODAY = new Date(2026, 11, 16, 12);

async function fillTheForm() {
  await fireEvent.changeText(screen.getByLabelText('Nombre del proyecto'), 'Migración de datos');
  await fireEvent.press(
    screen.getByRole('button', { name: 'Fecha de inicio: sin elegir. Cambiar' }),
  );
  await fireEvent.press(screen.getByRole('button', { name: 'Aceptar' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Fecha de fin: sin elegir. Cambiar' }));
  await fireEvent.press(screen.getByRole('button', { name: '30 dic 2026' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Aceptar' }));
}

describe('CreateProjectScreen', () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: TODAY });
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('sends the name and the dates, then opens the first activity of the project', async () => {
    const createProject = jest.fn(() => Promise.resolve({ id: 'new-project' }));
    await render(<CreateProjectScreen saveProject={createProject} />);

    await fillTheForm();
    await fireEvent.press(screen.getByRole('button', { name: 'Crear proyecto' }));

    expect(createProject).toHaveBeenCalledWith({
      name: 'Migración de datos',
      startDate: '2026-12-16',
      endDate: '2026-12-30',
    });
    expect(mockRouter.replace).toHaveBeenCalledWith({
      pathname: '/projects/[projectId]/new-activity',
      params: { projectId: 'new-project', first: 'true' },
    });
  });

  it('shows the message of the API under the field it names', async () => {
    const createProject = jest.fn(() =>
      Promise.reject(
        new ApiError(400, 'Validation failed', [
          { field: 'endDate', message: 'endDate must be after startDate' },
        ]),
      ),
    );
    await render(<CreateProjectScreen saveProject={createProject} />);

    await fillTheForm();
    await fireEvent.press(screen.getByRole('button', { name: 'Crear proyecto' }));

    expect(screen.getByText('endDate must be after startDate')).toBeOnTheScreen();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });
});
