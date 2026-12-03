import type { Tie } from '../../../types/bracket.types.js';
import { TeamRow } from '../TeamRow/TeamRow.js';
import styles from './TieCard.module.css';

type TieCardProps = {
  tie: Tie;
};

export function TieCard({ tie }: TieCardProps) {
  const { teamA, teamB, aggregateScore, winnerId } = tie;

  return (
    <article className={styles.tieCard} data-tie-id={tie.id}>
      <TeamRow
        team={teamA}
        score={aggregateScore.teamA}
        isWinner={winnerId !== null && teamA?.id === winnerId}
      />

      <div className={styles.divider} />

      <TeamRow
        team={teamB}
        score={aggregateScore.teamB}
        isWinner={winnerId !== null && teamB?.id === winnerId}
      />
    </article>
  );
}
