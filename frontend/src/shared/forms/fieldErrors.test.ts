import { fieldErrorsByName } from './fieldErrors';

describe('fieldErrorsByName', () => {
  it('looks up each message by the name of its field', () => {
    const messages = fieldErrorsByName([
      { field: 'bac', message: 'bac must be greater than 0' },
      { field: 'endDate', message: 'endDate must be after startDate' },
    ]);

    expect(messages).toEqual({
      bac: 'bac must be greater than 0',
      endDate: 'endDate must be after startDate',
    });
    expect(messages.name).toBeUndefined();
  });
});
