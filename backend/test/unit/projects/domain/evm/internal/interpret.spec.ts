import {
  interpretCost,
  interpretSchedule,
} from '../../../../../../src/projects/domain/evm/internal/interpret.js';

describe('interpretCost', () => {
  it('is over budget when the CPI is below 1', () => {
    expect(interpretCost(0.72)).toBe('OVER_BUDGET');
  });

  it('is over budget when the CPI is 0', () => {
    expect(interpretCost(0)).toBe('OVER_BUDGET');
  });

  it('is not available when the CPI is null', () => {
    expect(interpretCost(null)).toBe('NOT_AVAILABLE');
  });
});

describe('interpretSchedule', () => {
  it('is ahead when the SPI is above 1', () => {
    expect(interpretSchedule(1.05)).toBe('AHEAD');
  });
});
