export type FootballApiTeam = {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
};

export type FootballApiGoals = {
  home: number | null;
  away: number | null;
};

export type FootballApiScore = {
  winner: null | 'AWAY_TEAM' | 'HOME_TEAM' | 'DRAW';
  duration: string;
  fullTime: FootballApiGoals;
  halfTime: FootballApiGoals;
  regularTime?: FootballApiGoals;
  extraTime?: FootballApiGoals;
  penalties?: FootballApiGoals;
};
export type FootballApiCompetition = {
  id: number;
  name: string;
  code: string;
  type: string;
  emblem: string;
};
export type FootballApiSeason = {
  id: number;
  startDate: string;
  endDate: string;
  currentMatchday: number;
  winner: unknown;
};
export type FootballApiMatch = {
  id: number;
  utcDate: string;
  status: string;
  matchday: null | number;
  stage: string;
  group: null | string;
  competition: FootballApiCompetition;
  season: FootballApiSeason;
  homeTeam: FootballApiTeam;
  awayTeam: FootballApiTeam;
  score: FootballApiScore;
};
export type FootballApiResponse = {
  filters: FootballApiFilters;
  resultSet: FootballApiResultSet;
  competition: FootballApiCompetition;
  matches: FootballApiMatch[];
};
export type FootballApiFilters = {
  season: number;
};

export type FootballApiResultSet = {
  count: number;
  first: string;
  last: string;
  played: number;
};
