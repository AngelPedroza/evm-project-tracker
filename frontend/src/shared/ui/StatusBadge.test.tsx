import { render, screen } from '@testing-library/react-native';

import { StatusBadge } from './StatusBadge';

describe('StatusBadge', () => {
  it('shows the label of a cost status', async () => {
    await render(<StatusBadge status="OVER_BUDGET" />);

    expect(screen.getByText('Sobre presupuesto')).toBeOnTheScreen();
  });

  it('shows its own label when the indicator is not available', async () => {
    await render(<StatusBadge status="NOT_AVAILABLE" />);

    expect(screen.getByText('Sin datos')).toBeOnTheScreen();
  });
});
