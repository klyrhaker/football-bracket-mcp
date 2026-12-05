import type { FootballApiResponse } from '../types/footballApi.types.js';

const BASE_URL = 'https://api.football-data.org/v4';

export async function getMatches(
  competition: string,
  season: number,
  signal?: AbortSignal,
): Promise<FootballApiResponse> {
  const apiKey = process.env.FOOTBALL_API_KEY;

  if (!apiKey) {
    throw new Error('Football API key is missing');
  }

  const url = `${BASE_URL}/competitions/${competition}/matches?season=${season}`;
  
  const response = await fetch(url, {
    headers: {
      'X-Auth-Token': apiKey,
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Football API error: ${response.status}`);
  }

  const data: FootballApiResponse = await response.json();

  return data;
}
