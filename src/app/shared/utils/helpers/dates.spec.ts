import { formatDate } from './dates';
import { DatePipe } from '@angular/common';

const mockTransform = jest.fn();

jest.mock('@angular/common', () => ({
  DatePipe: jest.fn().mockImplementation(() => ({
    transform: mockTransform,
  })),
}));

const MockDatePipe = DatePipe as jest.MockedClass<typeof DatePipe>;

describe('formatDate', () => {
  beforeEach(() => {
    mockTransform.mockClear();
    MockDatePipe.mockClear();
  });

  it('should format valid date string correctly', () => {
    const mockDate = '2023-05-15T00:00:00';
    const expected = '2023-05-15';
    mockTransform.mockReturnValueOnce(expected);

    const result = formatDate(mockDate);

    expect(result).toBe(expected);
    expect(mockTransform).toHaveBeenCalledWith(mockDate, 'yyyy-MM-dd');
    expect(MockDatePipe).toHaveBeenCalledWith('en-US');
  });

  it('should return empty string when DatePipe returns null', () => {
    mockTransform.mockReturnValueOnce(null);

    const result = formatDate('invalid-date');

    expect(result).toBe('');
  });

  it('should handle empty input string', () => {
    mockTransform.mockReturnValueOnce(null);

    const result = formatDate('');

    expect(result).toBe('');
    expect(mockTransform).toHaveBeenCalledWith('', 'yyyy-MM-dd');
  });

  it('should use en-US locale', () => {
    formatDate('2023-01-01');

    expect(MockDatePipe).toHaveBeenCalledWith('en-US');
  });
});
