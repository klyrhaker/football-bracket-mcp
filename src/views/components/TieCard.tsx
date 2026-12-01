import type { Tie } from '../../types/bracket.types.js';
import { TeamRow } from './TeamRow.js';

type TieCardProps = {
  tie: Tie;
};

export function TieCard({ tie }: TieCardProps) {
  const { teamA, teamB, aggregateScore, winnerId } = tie;

  return (
    <article className="tie-card" data-tie-id={tie.id}>
      <TeamRow
        team={teamA}
        score={aggregateScore.teamA}
        isWinner={winnerId !== null && teamA?.id === winnerId}
      />

      <div className="tie-card__divider" />

      <TeamRow
        team={teamB}
        score={aggregateScore.teamB}
        isWinner={winnerId !== null && teamB?.id === winnerId}
      />
    </article>
  );
}
