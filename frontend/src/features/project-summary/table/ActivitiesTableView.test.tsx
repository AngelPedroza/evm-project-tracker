import { fireEvent, render, screen } from '@testing-library/react-native';

import { sampleProjectDetail } from '@/shared/api/sampleData';

import { ActivitiesTableView } from './ActivitiesTableView';

describe('ActivitiesTableView', () => {
  it('shows every activity and the project row with the Valores columns', async () => {
    await render(<ActivitiesTableView project={sampleProjectDetail} />);

    sampleProjectDetail.activities.forEach(({ name }) => {
      expect(screen.getByText(name)).toBeOnTheScreen();
    });
    expect(screen.getByText('Proyecto')).toBeOnTheScreen();
    expect(screen.getByText('BAC')).toBeOnTheScreen();
    expect(screen.getByText('$24.000')).toBeOnTheScreen();
  });

  it('shows the CPI column after switching to Costo', async () => {
    await render(<ActivitiesTableView project={sampleProjectDetail} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Costo' }));

    expect(screen.getByText('CPI')).toBeOnTheScreen();
    expect(screen.getByLabelText('0,72, por debajo de 1')).toBeOnTheScreen();
    expect(screen.queryByText('BAC')).not.toBeOnTheScreen();
  });
});
