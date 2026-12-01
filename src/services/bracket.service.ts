import type { FootballApiMatch, FootballApiResponse } from '../types/footballApi.types.js';

import type {
  Bracket,
  BracketStage,
  BracketRound,
  Match,
  Tie,
  Team,
} from '../types/bracket.types.js';

import { mapMatch } from '../mappers/bracket.mapper.js';

const STAGE_ORDER: BracketStage[] = [
  'ROUND_OF_32',
  'PLAYOFFS',
  'ROUND_OF_16',
  'QUARTER_FINALS',
  'SEMI_FINALS',
  'FINAL',
];

function mapStage(stage: string): BracketStage | null {
  switch (stage) {
    case 'PLAYOFFS':
      return 'PLAYOFFS';

    case 'LAST_32':
      return 'ROUND_OF_32';

    case 'LAST_16':
      return 'ROUND_OF_16';

    case 'QUARTER_FINALS':
      return 'QUARTER_FINALS';

    case 'SEMI_FINALS':
      return 'SEMI_FINALS';

    case 'FINAL':
      return 'FINAL';

    default:
      return null;
  }
}

function groupMatchesByStage(matches: FootballApiMatch[]): Map<BracketStage, Match[]> {
  const groups = new Map<BracketStage, Match[]>();

  for (const match of matches) {
    const stage = mapStage(match.stage);

    if (!stage) {
      continue;
    }

    const stageMatches = groups.get(stage) ?? [];

    stageMatches.push(mapMatch(match));

    groups.set(stage, stageMatches);
  }

  return groups;
}

function getTieId(match: Match): string {
  if (!match.homeTeam || !match.awayTeam) {
    return `match-${match.id}`;
  }

  const teamIds = [match.homeTeam.id, match.awayTeam.id].sort((a, b) => a - b);

  return teamIds.join('-');
}

function groupMatchesByTie(matches: Match[]): Map<string, Match[]> {
  const groups = new Map<string, Match[]>();

  for (const match of matches) {
    const tieId = getTieId(match);
    const tieMatches = groups.get(tieId) ?? [];

    tieMatches.push(match);

    groups.set(tieId, tieMatches);
  }

  return groups;
}

function calculateAggregateScore(
  matches: Match[],
  teamA: Team | null,
  teamB: Team | null,
): Tie['aggregateScore'] {
  if (!teamA || !teamB) {
    return {
      teamA: null,
      teamB: null,
    };
  }

  let teamAScore = 0;
  let teamBScore = 0;
  let hasScore = false;

  for (const match of matches) {
    const { home, away } = match.score;

    if (home === null || away === null) {
      continue;
    }

    hasScore = true;

    if (match.homeTeam?.id === teamA.id) {
      teamAScore += home;
      teamBScore += away;
    } else {
      teamAScore += away;
      teamBScore += home;
    }
  }

  return {
    teamA: hasScore ? teamAScore : null,
    teamB: hasScore ? teamBScore : null,
  };
}

function getTieWinnerId(
  matches: Match[],
  teamA: Team | null,
  teamB: Team | null,
  aggregateScore: Tie['aggregateScore'],
  expectedMatches: number,
): number | null {
  if (!teamA || !teamB) {
    return null;
  }

  if (
    matches.length !== expectedMatches ||
    !matches.every((match) => match.status === 'finished')
  ) {
    return null;
  }

  if (matches.some((match) => match.score.home === null || match.score.away === null)) {
    return null;
  }

  const { teamA: scoreA, teamB: scoreB } = aggregateScore;

  if (scoreA === null || scoreB === null) {
    return null;
  }

  if (scoreA > scoreB) {
    return teamA.id;
  }

  if (scoreB > scoreA) {
    return teamB.id;
  }

  const penaltyMatch = matches.find((match) => match.penalties !== null);

  return penaltyMatch?.winnerId ?? null;
}

function buildTie(id: string, stage: BracketStage, matches: Match[]): Tie {
  const sortedMatches = [...matches].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  const firstMatch = sortedMatches[0];

  const teamA = firstMatch?.homeTeam ?? null;
  const teamB = firstMatch?.awayTeam ?? null;

  const aggregateScore = calculateAggregateScore(sortedMatches, teamA, teamB);

  const expectedMatches = stage === 'FINAL' ? 1 : 2;

  return {
    id: `${stage}-${id}`,
    teamA,
    teamB,
    matches: sortedMatches,
    aggregateScore,
    winnerId: getTieWinnerId(sortedMatches, teamA, teamB, aggregateScore, expectedMatches),
  };
}

function buildRound(stage: BracketStage, matches: Match[]): BracketRound {
  const groups = groupMatchesByTie(matches);

  const ties = Array.from(groups, ([id, tieMatches]) => buildTie(id, stage, tieMatches));

  return {
    stage,
    ties,
  };
}

function getBracketWinner(rounds: BracketRound[]): Team | null {
  const finalRound = rounds.find((round) => round.stage === 'FINAL');

  const finalTie = finalRound?.ties[0];

  if (!finalTie || finalTie.winnerId === null) {
    return null;
  }

  if (finalTie.teamA?.id === finalTie.winnerId) {
    return finalTie.teamA;
  }

  if (finalTie.teamB?.id === finalTie.winnerId) {
    return finalTie.teamB;
  }

  return null;
}

export function buildBracket(response: FootballApiResponse): Bracket {
  const groups = groupMatchesByStage(response.matches);

  const rounds: BracketRound[] = [];

  for (const stage of STAGE_ORDER) {
    const matches = groups.get(stage);

    if (!matches?.length) {
      continue;
    }

    rounds.push(buildRound(stage, matches));
  }

  return {
    competition: {
      id: response.competition.id,
      name: response.competition.name,
      code: response.competition.code,
      emblem: response.competition.emblem,
    },
    season: response.filters.season,
    rounds,
    winner: getBracketWinner(rounds),
  };
}
