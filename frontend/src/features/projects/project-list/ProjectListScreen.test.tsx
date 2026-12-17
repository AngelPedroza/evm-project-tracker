import { render, screen } from '@testing-library/react-native';

import { ProjectListScreen } from './ProjectListScreen';

describe('ProjectListScreen', () => {
  it('shows the screen title', async () => {
    await render(<ProjectListScreen />);

    expect(screen.getByText('Proyectos')).toBeOnTheScreen();
  });
});
