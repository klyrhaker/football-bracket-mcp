import type { Team, Tie, BracketRound, Bracket } from '../../types/bracket.types.js';

export const mockArsenal: Team = {
  id: 57,
  name: 'Arsenal',
  crest: 'https://crests.football-data.org/57.png',
};

export const mockRealMadrid: Team = {
  id: 86,
  name: 'Real Madrid',
  crest: 'https://crests.football-data.org/86.png',
};

export const mockPSG: Team = {
  id: 524,
  name: 'PSG',
  crest: 'https://crests.football-data.org/524.png',
};

export const mockInter: Team = {
  id: 108,
  name: 'Inter',
  crest: 'https://crests.football-data.org/108.png',
};

export const mockTie: Tie = {
  id: '57-86',
  teamA: mockArsenal,
  teamB: mockRealMadrid,
  matches: [],
  aggregateScore: {
    teamA: 5,
    teamB: 1,
  },
  winnerId: mockArsenal.id,
};

export const mockQuarterFinal: BracketRound = {
  stage: 'QUARTER_FINALS',
  ties: [
    mockTie,
    {
      id: '524-108',
      teamA: mockPSG,
      teamB: mockInter,
      matches: [],
      aggregateScore: {
        teamA: 3,
        teamB: 2,
      },
      winnerId: mockPSG.id,
    },
  ],
};

export const mockBracket: Bracket = {
  competition: {
    id: 2001,
    name: 'UEFA Champions League',
    code: 'CL',
    emblem: 'https://crests.football-data.org/CL.png',
  },
  season: 2024,
  rounds: [
    mockQuarterFinal,
    {
      stage: 'FINAL',
      ties: [
        {
          id: '57-524',
          teamA: mockArsenal,
          teamB: mockPSG,
          matches: [],
          aggregateScore: {
            teamA: 0,
            teamB: 2,
          },
          winnerId: mockPSG.id,
        },
      ],
    },
  ],
  winner: mockPSG,
};
