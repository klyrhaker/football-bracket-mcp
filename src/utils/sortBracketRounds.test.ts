import { sortBracketRounds } from './sortBracketRounds.js';

import { mockBracket, mockQuarterFinal, mockTie } from '../mocks/fixtures/bracket.js';

import type { BracketRound } from '../types/bracket.types.js';

describe('sortBracketRounds', () => {
  test('should sort ties according to the next round teams', () => {
    const rounds: BracketRound[] = [
      {
        ...mockQuarterFinal,
        ties: [...mockQuarterFinal.ties].reverse(),
      },
      mockBracket.rounds[1],
    ];

    const result = sortBracketRounds(rounds);

    expect(result[0].ties.map((tie) => tie.winnerId)).toEqual([57, 524]);
  });

  test('should preserve ties without a connection', () => {
    const unfinishedTie = {
      ...mockTie,
      id: 'unfinished-tie',
      winnerId: null,
    };

    const rounds: BracketRound[] = [
      {
        ...mockQuarterFinal,
        ties: [unfinishedTie, ...mockQuarterFinal.ties],
      },
      mockBracket.rounds[1],
    ];

    const result = sortBracketRounds(rounds);

    expect(result[0].ties.map((tie) => tie.id)).toEqual(['57-86', '524-108', 'unfinished-tie']);
  });

  test('should not mutate original rounds', () => {
    const rounds: BracketRound[] = [
      {
        ...mockQuarterFinal,
        ties: [...mockQuarterFinal.ties].reverse(),
      },
      mockBracket.rounds[1],
    ];

    const original = structuredClone(rounds);

    sortBracketRounds(rounds);

    expect(rounds).toEqual(original);
  });

  test('should preserve a single round', () => {
    const rounds = [mockQuarterFinal];

    expect(sortBracketRounds(rounds)).toEqual(rounds);
  });

  test('should return an empty array when rounds are missing', () => {
    expect(sortBracketRounds([])).toEqual([]);
  });

  test('should sort multiple rounds backwards', () => {
    const semiFinal: BracketRound = {
      stage: 'SEMI_FINALS',
      ties: [...mockQuarterFinal.ties].reverse(),
    };

    const rounds: BracketRound[] = [
      {
        ...mockQuarterFinal,
        ties: [...mockQuarterFinal.ties].reverse(),
      },
      semiFinal,
      mockBracket.rounds[1],
    ];

    const result = sortBracketRounds(rounds);

    expect(result[0].ties.map((tie) => tie.winnerId)).toEqual([57, 524]);

    expect(result[1].ties.map((tie) => tie.winnerId)).toEqual([57, 524]);
  });
});
