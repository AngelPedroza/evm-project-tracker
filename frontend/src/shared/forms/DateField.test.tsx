import { render, screen } from '@testing-library/react-native';

import { DateField } from './DateField';

const doNothing = () => undefined;

describe('DateField', () => {
  it('shows the chosen date as the design writes it', async () => {
    await render(<DateField label="Fecha de inicio" value="2026-11-02" onChange={doNothing} />);

    expect(screen.getByText('2 nov 2026')).toBeOnTheScreen();
  });

  it('shows the error text under the field', async () => {
    await render(
      <DateField
        label="Fecha de fin"
        value={null}
        onChange={doNothing}
        error="Elige la fecha de inicio y la de fin."
      />,
    );

    expect(screen.getByText('Elegir fecha')).toBeOnTheScreen();
    expect(screen.getByText('Elige la fecha de inicio y la de fin.')).toBeOnTheScreen();
  });
});
