import { buildBracket } from './bracket.service.js';
import { mockFootballApiResponse } from '../mocks/fixtures/footballApiResponse.js';

import type { FootballApiMatch } from '../types/footballApi.types.js';

const firstMatch: FootballApiMatch = {
  ...mockFootballApiResponse.matches[0]!,
  stage: 'QUARTER_FINALS',
};

const secondMatch: FootballApiMatch = {
  ...firstMatch,
  id: firstMatch.id + 1,
  utcDate: '2024-09-24T16:45:00Z',
  homeTeam: firstMatch.awayTeam,
  awayTeam: firstMatch.homeTeam,
  score: {
    ...firstMatch.score,
    winner: 'AWAY_TEAM',
    fullTime: {
      home: 1,
      away: 2,
    },
  },
};

describe('buildBracket', () => {
  test('should exclude league stage matches', () => {
    const result = buildBracket(mockFootballApiResponse);

    expect(result.rounds).toEqual([]);
    expect(result.winner).toBeNull();
  });

  test('should group two matches into one tie', () => {
    const result = buildBracket({
      ...mockFootballApiResponse,
      matches: [firstMatch, secondMatch],
    });

    expect(result.rounds).toHaveLength(1);
    expect(result.rounds[0]?.stage).toBe('QUARTER_FINALS');
    expect(result.rounds[0]?.ties).toHaveLength(1);
    expect(result.rounds[0]?.ties[0]?.matches).toHaveLength(2);
  });

  test('should calculate aggregate score and winner', () => {
    const result = buildBracket({
      ...mockFootballApiResponse,
      matches: [firstMatch, secondMatch],
    });

    const tie = result.rounds[0]?.ties[0];

    expect(tie?.aggregateScore).toEqual({
      teamA: 2,
      teamB: 4,
    });

    expect(tie?.winnerId).toBe(firstMatch.awayTeam.id);
  });

  test('should not determine winner after first leg', () => {
    const result = buildBracket({
      ...mockFootballApiResponse,
      matches: [firstMatch],
    });

    expect(result.rounds[0]?.ties[0]?.winnerId).toBeNull();
  });

  test('should determine winner by penalties', () => {
    const penaltyMatch: FootballApiMatch = {
      ...secondMatch,
      score: {
        ...secondMatch.score,
        duration: 'PENALTY_SHOOTOUT',
        winner: 'HOME_TEAM',
        fullTime: {
          home: 4,
          away: 4,
        },
        penalties: {
          home: 4,
          away: 1,
        },
      },
    };

    const result = buildBracket({
      ...mockFootballApiResponse,
      matches: [firstMatch, penaltyMatch],
    });

    const tie = result.rounds[0]?.ties[0];

    expect(tie?.aggregateScore).toEqual({
      teamA: 3,
      teamB: 3,
    });

    expect(tie?.winnerId).toBe(firstMatch.awayTeam.id);
  });

  test('should determine tournament winner', () => {
    const result = buildBracket({
      ...mockFootballApiResponse,
      matches: [
        {
          ...firstMatch,
          stage: 'FINAL',
        },
      ],
    });

    expect(result.winner?.id).toBe(firstMatch.awayTeam.id);
  });
});
