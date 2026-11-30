import { http, HttpResponse } from 'msw';

import { mockFootballApiResponse } from './fixtures/footballApiResponse.js';

export const handlers = [
  http.get('https://api.football-data.org/v4/competitions/:competition/matches', () => {
    return HttpResponse.json(mockFootballApiResponse);
  }),
];
