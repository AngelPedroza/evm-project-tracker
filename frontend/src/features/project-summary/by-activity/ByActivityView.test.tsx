import { render, screen } from '@testing-library/react-native';

import { sampleProjectDetail } from '@/shared/api/sampleData';

import { ByActivityView } from './ByActivityView';

describe('ByActivityView', () => {
  it('shows the three bars with the project totals and names every activity in the list', async () => {
    await render(<ByActivityView project={sampleProjectDetail} />);

    expect(screen.getByText('Planificado')).toBeOnTheScreen();
    expect(screen.getByText('Completado')).toBeOnTheScreen();
    expect(screen.getByText('Gastado')).toBeOnTheScreen();
    expect(screen.getByText('$8.600')).toBeOnTheScreen();
    expect(screen.getByText('$6.000')).toBeOnTheScreen();
    expect(screen.getByText('$8.300')).toBeOnTheScreen();
    for (const activity of sampleProjectDetail.activities) {
      expect(screen.getByText(activity.name)).toBeOnTheScreen();
    }
  });
});
