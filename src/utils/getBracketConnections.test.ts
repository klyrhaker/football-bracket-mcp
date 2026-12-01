import { getBracketConnections } from './getBracketConnections.js';

import { mockBracket, mockQuarterFinal, mockTie } from '../mocks/fixtures/bracket.js';

import type { BracketRound } from '../types/bracket.types.js';

describe('getBracketConnections', () => {
  test('should connect ties with the next round', () => {
    const result = getBracketConnections(mockBracket.rounds);

    expect(result).toEqual([
      {
        fromTieId: '57-86',
        toTieId: '57-524',
      },
      {
        fromTieId: '524-108',
        toTieId: '57-524',
      },
    ]);
  });

  test('should skip ties without a winner', () => {
    const rounds: BracketRound[] = [
      {
        ...mockQuarterFinal,
        ties: [
          {
            ...mockTie,
            winnerId: null,
          },
        ],
      },
      mockBracket.rounds[1],
    ];

    expect(getBracketConnections(rounds)).toEqual([]);
  });

  test('should skip ties without a matching team in the next round', () => {
    const rounds: BracketRound[] = [
      {
        ...mockQuarterFinal,
        ties: [
          {
            ...mockTie,
            winnerId: mockTie.teamB!.id,
          },
        ],
      },
      mockBracket.rounds[1],
    ];

    expect(getBracketConnections(rounds)).toEqual([]);
  });

  test('should return an empty array for a single round', () => {
    expect(getBracketConnections([mockQuarterFinal])).toEqual([]);
  });

  test('should return an empty array when rounds are missing', () => {
    expect(getBracketConnections([])).toEqual([]);
  });

  test('should not mutate original rounds', () => {
    const rounds = structuredClone(mockBracket.rounds);
    const original = structuredClone(rounds);

    getBracketConnections(rounds);

    expect(rounds).toEqual(original);
  });
});
