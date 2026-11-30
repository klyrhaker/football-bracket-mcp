import type { FootballApiResponse } from '../../types/footballApi.types.js';

export const mockFootballApiResponse: FootballApiResponse = {
  filters: {
    season: 2024,
  },
  resultSet: {
    count: 1,
    first: '2024-09-17',
    last: '2024-09-17',
    played: 1,
  },
  competition: {
    id: 2001,
    name: 'UEFA Champions League',
    code: 'CL',
    type: 'CUP',
    emblem: 'https://crests.football-data.org/CL.png',
  },
  matches: [
    {
      competition: {
        id: 2001,
        name: 'UEFA Champions League',
        code: 'CL',
        type: 'CUP',
        emblem: 'https://crests.football-data.org/CL.png',
      },
      season: {
        id: 2350,
        startDate: '2024-09-17',
        endDate: '2025-05-31',
        currentMatchday: 8,
        winner: null,
      },
      id: 524039,
      utcDate: '2024-09-17T16:45:00Z',
      status: 'FINISHED',
      matchday: 1,
      stage: 'LEAGUE_STAGE',
      group: null,
      homeTeam: {
        id: 1871,
        name: 'BSC Young Boys',
        shortName: 'Young Boys',
        tla: 'YOB',
        crest: 'https://crests.football-data.org/1871.png',
      },
      awayTeam: {
        id: 58,
        name: 'Aston Villa FC',
        shortName: 'Aston Villa',
        tla: 'AVL',
        crest: 'https://crests.football-data.org/58.png',
      },
      score: {
        winner: 'AWAY_TEAM',
        duration: 'REGULAR',
        fullTime: {
          home: 0,
          away: 3,
        },
        halfTime: {
          home: 0,
          away: 2,
        },
      },
    },
  ],
};
