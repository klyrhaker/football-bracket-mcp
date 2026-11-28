export function formatSeason(year: number): string {
  if (year > 9999 || year < 1000 || !Number.isInteger(year)) {
    throw new RangeError('Invalid year');
  }

  const nextYear = year + 1;

  return `${year}/${String(nextYear).slice(-2)}`;
}
