export function getSeasonYears(startYear: number, endYear: number): number[] {
  if (startYear > endYear) {
    throw new RangeError('Start year must not exceed end year');
  }
  const result: number[] = [];
  for (let i = 0; i <= endYear - startYear; i++) {
    result.push(endYear - i);
  }
  return result;
}
