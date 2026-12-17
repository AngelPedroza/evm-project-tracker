import { fireEvent, render, screen } from '@testing-library/react-native';

import { sampleProjectDetail } from '@/shared/api/sampleData';
import type { ProjectDetail } from '@/shared/api/types';

import { ProjectSummaryScreen } from './ProjectSummaryScreen';

/** The chart library keeps animation timers running after a test: the screen test does not draw it. */
jest.mock('react-native-gifted-charts', () => ({ LineChart: () => null }));

/** The "En el tiempo" view reads the curve on its own: here it gets the contract's example. */
jest.mock('@/shared/api/projectsApi', () => ({
  ...jest.requireActual<typeof import('@/shared/api/projectsApi')>('@/shared/api/projectsApi'),
  getPlannedValueCurve: jest.fn(() =>
    Promise.resolve(
      jest.requireActual<typeof import('@/shared/api/sampleData')>('@/shared/api/sampleData')
        .samplePlannedValueCurve,
    ),
  ),
}));

const OVER_TIME_LABEL = /Avance acumulado como porcentaje del presupuesto/;

/** The contract's example project with no cost recorded: AC is 0, so CPI, EAC and VAC are not available. */
const projectWithoutCost: ProjectDetail = {
  ...sampleProjectDetail,
  metrics: { ...sampleProjectDetail.metrics, ac: 0, cv: 6000, cpi: null, eac: null, vac: null },
  percentOfBac: { ...sampleProjectDetail.percentOfBac, ac: 0 },
  status: { cost: 'NOT_AVAILABLE', schedule: 'BEHIND' },
};

function renderSummaryOf(project: ProjectDetail) {
  const fetchProject = jest.fn(() => Promise.resolve(project));

  return render(<ProjectSummaryScreen projectId={project.id} fetchProject={fetchProject} />);
}

describe('ProjectSummaryScreen', () => {
  it('shows the project CPI, its status and the cutoff date', async () => {
    await renderSummaryOf(sampleProjectDetail);

    expect(await screen.findByText('0,72')).toBeOnTheScreen();
    expect(screen.getByText('Sobre presupuesto y atrasado')).toBeOnTheScreen();
    expect(screen.getByText('Hoy, 16 dic 2026')).toBeOnTheScreen();
  });

  it('shows N/A when the project CPI is null', async () => {
    await renderSummaryOf(projectWithoutCost);

    expect(await screen.findByLabelText('CPI N/A. El umbral es 1.')).toBeOnTheScreen();
    expect(screen.getAllByText('N/A')).toHaveLength(3);
    expect(screen.getByText('Sin datos')).toBeOnTheScreen();
  });

  it('swaps the view when another option of the selector is pressed', async () => {
    await renderSummaryOf(sampleProjectDetail);
    expect(await screen.findByLabelText(OVER_TIME_LABEL)).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Tabla' }));

    expect(screen.getByLabelText('Indicadores por actividad y del proyecto')).toBeOnTheScreen();
    expect(screen.queryByLabelText(OVER_TIME_LABEL)).not.toBeOnTheScreen();
  });
});
