import { http, HttpResponse } from 'msw';
import { vi } from 'vitest';

import { getMatches } from './footballApi.js';
import { server } from '../mocks/server.js';
import { mockFootballApiResponse } from '../mocks/fixtures/footballApiResponse.js';

const API_URL = 'https://api.football-data.org/v4/competitions/CL/matches';

describe('getMatches', () => {
  beforeEach(() => {
    vi.stubEnv('FOOTBALL_API_KEY', 'test-api-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  test('should return matches', async () => {
    const result = await getMatches('CL', 2024);

    expect(result).toEqual(mockFootballApiResponse);
  });

  test('should send correct season and API token', async () => {
    server.use(
      http.get(API_URL, ({ request }) => {
        const url = new URL(request.url);

        expect(url.searchParams.get('season')).toBe('2024');
        expect(request.headers.get('X-Auth-Token')).toBe('test-api-key');

        return HttpResponse.json(mockFootballApiResponse);
      }),
    );

    await getMatches('CL', 2024);
  });

  test('should throw an error on HTTP failure', async () => {
    server.use(
      http.get(API_URL, () => {
        return HttpResponse.json({ message: 'Server error' }, { status: 500 });
      }),
    );

    await expect(getMatches('CL', 2024)).rejects.toThrow();
  });

  test('should throw an error on network failure', async () => {
    server.use(
      http.get(API_URL, () => {
        return HttpResponse.error();
      }),
    );

    await expect(getMatches('CL', 2024)).rejects.toThrow();
  });
});
