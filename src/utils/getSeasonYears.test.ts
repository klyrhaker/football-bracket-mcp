import { getSeasonYears } from './getSeasonYears.js';

describe('getSeasonYears', () => {
  test('should return years in descending order', () => {
    expect(getSeasonYears(2010, 2012)).toEqual([2012, 2011, 2010]);
  });

  test('should return a single year when both years are equal', () => {
    expect(getSeasonYears(2024, 2024)).toEqual([2024]);
  });

  test('should throw RangeError when startYear exceeds endYear', () => {
    expect(() => getSeasonYears(2024, 2020)).toThrow(RangeError);
  });
});
