import { mapMatch } from './bracket.mapper.js';
import { mockFootballApiResponse } from '../mocks/fixtures/footballApiResponse.js';

const mockMatch = mockFootballApiResponse.matches[0]!;

describe('mapMatch', () => {
  test('should map API match to domain match', () => {
    const result = mapMatch(mockMatch);

    expect(result).toEqual({
      id: 524039,
      date: '2024-09-17T16:45:00Z',
      status: 'finished',
      homeTeam: {
        id: 1871,
        name: 'Young Boys',
        crest: 'https://crests.football-data.org/1871.png',
      },
      awayTeam: {
        id: 58,
        name: 'Aston Villa',
        crest: 'https://crests.football-data.org/58.png',
      },
      score: {
        home: 0,
        away: 3,
      },
      penalties: null,
      winnerId: 58,
    });
  });

  test('should map scheduled match', () => {
    const result = mapMatch({
      ...mockMatch,
      status: 'SCHEDULED',
      score: {
        ...mockMatch.score,
        winner: null,
        fullTime: {
          home: null,
          away: null,
        },
      },
    });

    expect(result.status).toBe('scheduled');
    expect(result.winnerId).toBeNull();
    expect(result.score).toEqual({
      home: null,
      away: null,
    });
  });

  test('should return null winner for a draw', () => {
    const result = mapMatch({
      ...mockMatch,
      score: {
        ...mockMatch.score,
        winner: 'DRAW',
        fullTime: {
          home: 1,
          away: 1,
        },
      },
    });

    expect(result.winnerId).toBeNull();
  });

  test('should map unknown status', () => {
    const result = mapMatch({
      ...mockMatch,
      status: 'INVALID_STATUS',
    });

    expect(result.status).toBe('unknown');
  });
});
