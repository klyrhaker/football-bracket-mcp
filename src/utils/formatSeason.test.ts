import { formatSeason } from './formatSeason.js';

describe('formatSeason', () => {
  test.each([
    [2024, '2024/25'],
    [1999, '1999/00'],
    [2000, '2000/01'],
    [2009, '2009/10'],
  ])('should format %i as %s', (year, expected) => {
    expect(formatSeason(year)).toBe(expected);
  });
  test.each([-2025, 999, 10000])('should throw RangeError for invalid year %s', (year) => {
    expect(() => formatSeason(year)).toThrow(RangeError);
  });
});
