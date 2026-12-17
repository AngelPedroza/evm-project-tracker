import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { ApiError, NO_RESPONSE_STATUS_CODE } from '@/shared/api/ApiError';
import { samplePlannedValueCurve, sampleProjectDetail } from '@/shared/api/sampleData';
import type { PlannedValueCurve } from '@/shared/api/types';

import { OverTimeView } from './OverTimeView';

type MockPoint = { dataPointLabelComponent?: () => ReactNode };
type MockLineChartProps = Record<'data2' | 'data3' | 'data4', MockPoint[] | undefined>;

/**
 * Stands in for react-native-gifted-charts' LineChart, which does not load under
 * Jest: it renders only the labels of the marker points it receives.
 */
jest.mock('react-native-gifted-charts', () => {
  const { createElement, Fragment } = jest.requireActual<typeof import('react')>('react');

  return {
    LineChart: ({ data2, data3, data4 }: MockLineChartProps) =>
      createElement(
        Fragment,
        null,
        ...[data2, data3, data4]
          .flatMap((points) => points ?? [])
          .flatMap((point) =>
            point.dataPointLabelComponent ? [point.dataPointLabelComponent()] : [],
          ),
      ),
  };
});

const PHONE_CONTENT_WIDTH = 358;
const CHART_DESCRIPTION =
  'Avance acumulado como porcentaje del presupuesto, del 1 nov al 30 ene. ' +
  'Hoy, 16 dic 2026: planificado 36% ($8.600), completado 25% ($6.000) y gastado 35% ($8.300).';

function renderViewReadingWith(fetchCurve: () => Promise<PlannedValueCurve>) {
  return render(<OverTimeView project={sampleProjectDetail} fetchPlannedValueCurve={fetchCurve} />);
}

describe('OverTimeView', () => {
  it('labels the PV, EV and AC points with their percentage of the BAC', async () => {
    await renderViewReadingWith(() => Promise.resolve(samplePlannedValueCurve));

    const chart = await screen.findByLabelText(CHART_DESCRIPTION);
    await fireEvent(chart, 'layout', { nativeEvent: { layout: { width: PHONE_CONTENT_WIDTH } } });

    expect(screen.getByText('Planificado 36%')).toBeOnTheScreen();
    expect(screen.getByText('Completado 25%')).toBeOnTheScreen();
    expect(screen.getByText('Gastado 35%')).toBeOnTheScreen();
    expect(screen.getByText('Presupuesto $24.000')).toBeOnTheScreen();
  });

  it('shows an error with a retry inside the view when the curve cannot be read', async () => {
    const fetchCurve = jest.fn(
      (): Promise<PlannedValueCurve> =>
        Promise.reject(new ApiError(NO_RESPONSE_STATUS_CODE, 'Could not reach the server')),
    );
    await renderViewReadingWith(fetchCurve);

    expect(await screen.findByText('No se pudo cargar la gráfica')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Reintentar' }));

    expect(fetchCurve).toHaveBeenCalledTimes(2);
  });
});
