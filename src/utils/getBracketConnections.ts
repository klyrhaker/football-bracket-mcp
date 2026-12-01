import type { BracketConnection, BracketRound } from '../types/bracket.types.js';

export function getBracketConnections(rounds: BracketRound[]): BracketConnection[] {
  const connections: BracketConnection[] = [];

  for (let i = 0; i < rounds.length - 1; i++) {
    const currentRound = rounds[i];
    const nextRound = rounds[i + 1];

    for (const tie of currentRound.ties) {
      if (tie.winnerId === null) {
        continue;
      }

      const nextTie = nextRound.ties.find(
        (nextTie) => nextTie.teamA?.id === tie.winnerId || nextTie.teamB?.id === tie.winnerId,
      );

      if (nextTie) {
        connections.push({
          fromTieId: tie.id,
          toTieId: nextTie.id,
        });
      }
    }
  }

  return connections;
}
