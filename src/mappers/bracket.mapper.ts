import type {
  FootballApiTeam,
  FootballApiGoals,
  FootballApiMatch,
  FootballApiScore,
} from '../types/footballApi.types.js';

import type { Team, Score, Match, MatchStatus } from '../types/bracket.types.js';
export function mapMatchScore(score: FootballApiScore): Score {
  if (score.penalties) {
    const { fullTime, penalties } = score;

    return {
      home:
        fullTime.home !== null && penalties.home !== null ? fullTime.home - penalties.home : null,
      away:
        fullTime.away !== null && penalties.away !== null ? fullTime.away - penalties.away : null,
    };
  }

  return mapScore(score.fullTime);
}
export function mapTeam(team: FootballApiTeam | null): Team | null {
  if (!team || team.id == null) {
    return null;
  }

  return {
    id: team.id,
    name: team.shortName || team.name,
    crest: team.crest,
  };
}

export function mapScore(score: FootballApiGoals): Score {
  return {
    home: score.home,
    away: score.away,
  };
}

export function mapMatchStatus(status: string): MatchStatus {
  switch (status) {
    case 'SCHEDULED':
    case 'TIMED':
      return 'scheduled';

    case 'IN_PLAY':
    case 'PAUSED':
      return 'live';

    case 'FINISHED':
      return 'finished';

    case 'POSTPONED':
      return 'postponed';

    case 'CANCELLED':
      return 'cancelled';

    default:
      return 'unknown';
  }
}

export function mapWinnerId(match: FootballApiMatch): number | null {
  if (match.status !== 'FINISHED') {
    return null;
  }

  switch (match.score.winner) {
    case 'HOME_TEAM':
      return match.homeTeam?.id ?? null;

    case 'AWAY_TEAM':
      return match.awayTeam?.id ?? null;

    default:
      return null;
  }
}
export function mapMatch(match: FootballApiMatch): Match {
  return {
    id: match.id,
    date: match.utcDate,
    status: mapMatchStatus(match.status),
    homeTeam: mapTeam(match.homeTeam),
    awayTeam: mapTeam(match.awayTeam),
    score: mapMatchScore(match.score),
    penalties: match.score.penalties ? mapScore(match.score.penalties) : null,
    winnerId: mapWinnerId(match),
  };
}
