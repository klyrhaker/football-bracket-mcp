import type { BracketRound, Tie } from '../types/bracket.types.js';

function sortTies(ties: Tie[], nextRoundTies: Tie[]): Tie[] {
  const sortedTies: Tie[] = [];
  const usedTieIds = new Set<string>();

  for (const nextTie of nextRoundTies) {
    const teamIds = [nextTie.teamA?.id, nextTie.teamB?.id];

    for (const teamId of teamIds) {
      if (teamId === undefined) {
        continue;
      }

      const previousTie = ties.find((tie) => tie.winnerId === teamId && !usedTieIds.has(tie.id));

      if (previousTie) {
        sortedTies.push(previousTie);
        usedTieIds.add(previousTie.id);
      }
    }
  }

  const remainingTies = ties.filter((tie) => !usedTieIds.has(tie.id));

  return [...sortedTies, ...remainingTies];
}

export function sortBracketRounds(rounds: BracketRound[]): BracketRound[] {
  const sortedRounds = rounds.map((round) => ({
    ...round,
    ties: [...round.ties],
  }));

  for (let i = sortedRounds.length - 2; i >= 0; i--) {
    const currentRound = sortedRounds[i];
    const nextRound = sortedRounds[i + 1];

    currentRound.ties = sortTies(currentRound.ties, nextRound.ties);
  }

  return sortedRounds;
}
