import { calendarDayLook } from './calendarDayLook';

describe('calendarDayLook', () => {
  it('draws only the black circle on a selected day that is also today and the reference', () => {
    const look = calendarDayLook('2026-12-16', 'today', {
      selected: true,
      marked: true,
      accessibilityLabel: 'Inicio del proyecto',
    });

    expect(look).toEqual({
      isSelected: true,
      isDisabled: false,
      hasReferenceCircle: false,
      hasTodayRing: false,
      isNumberGrey: false,
      accessibilityLabel: '16 dic 2026, Hoy, Inicio del proyecto',
    });
  });

  it('greys a today that cannot be chosen and drops its ring', () => {
    const look = calendarDayLook('2026-12-16', 'today', { disabled: true });

    expect(look).toEqual({
      isSelected: false,
      isDisabled: true,
      hasReferenceCircle: false,
      hasTodayRing: false,
      isNumberGrey: true,
      accessibilityLabel: '16 dic 2026',
    });
  });
});
