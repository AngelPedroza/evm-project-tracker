import { render, screen } from '@testing-library/react-native';

import type { ProjectSummary } from '@/shared/api/types';

import { ProjectListScreen } from './ProjectListScreen';

const portalProject: ProjectSummary = {
  id: 'p1',
  name: 'Portal de clientes',
  activityCount: 4,
  cpi: 0.7229,
  spi: 0.6977,
  eac: 33200,
  status: { cost: 'OVER_BUDGET', schedule: 'BEHIND' },
};

describe('ProjectListScreen', () => {
  it('shows each project with its status', async () => {
    const fetchProjects = jest.fn(() => Promise.resolve([portalProject]));

    await render(<ProjectListScreen fetchProjects={fetchProjects} />);

    expect(await screen.findByText('Portal de clientes')).toBeOnTheScreen();
    expect(screen.getByText('Sobre presupuesto')).toBeOnTheScreen();
  });

  it('invites to create the first project when there are none', async () => {
    const fetchNoProjects = jest.fn(() => Promise.resolve<ProjectSummary[]>([]));

    await render(<ProjectListScreen fetchProjects={fetchNoProjects} />);

    expect(await screen.findByText('Aún no hay proyectos')).toBeOnTheScreen();
    expect(screen.getByText('Nuevo proyecto')).toBeOnTheScreen();
  });
});
