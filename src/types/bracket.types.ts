export type Team = {
  id: number;
  name: string;
  crest: string;
};

export type Score = {
  home: number | null;
  away: number | null;
};

export type MatchStatus = 'scheduled' | 'live' | 'finished' | 'postponed' | 'cancelled' | 'unknown';

export type Match = {
  id: number;
  date: string;
  status: MatchStatus;
  homeTeam: Team | null;
  awayTeam: Team | null;
  score: Score;
  penalties: Score | null;
  winnerId: number | null;
};

export type Tie = {
  id: string;
  teamA: Team | null;
  teamB: Team | null;
  matches: Match[];
  aggregateScore: {
    teamA: number | null;
    teamB: number | null;
  };
  winnerId: number | null;
};

export type BracketStage =
  'PLAYOFFS' | 'ROUND_OF_32' | 'ROUND_OF_16' | 'QUARTER_FINALS' | 'SEMI_FINALS' | 'FINAL';

export type BracketRound = {
  stage: BracketStage;
  ties: Tie[];
};

export type Bracket = {
  competition: {
    id: number;
    name: string;
    code: string;
    emblem: string;
  };
  season: number;
  rounds: BracketRound[];
  winner: Team | null;
};
export type BracketConnection = {
  fromTieId: string;
  toTieId: string;
};
