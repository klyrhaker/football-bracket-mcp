import type { Tie } from '../../../types/bracket.types.js';
import { TeamRow } from '../TeamRow/TeamRow.js';
import styles from './TieCard.module.css';

type TieCardProps = {
  tie: Tie;
  isSelected: boolean;
  onSelect: (tieId: string) => void;
};

export function TieCard({ tie, isSelected, onSelect }: TieCardProps) {
  const { teamA, teamB, aggregateScore, winnerId } = tie;

  return (
    <button
      type="button"
      className={`${styles.tieCard} ${isSelected ? styles.selected : ''}`}
      data-tie-id={tie.id}
      aria-label={`${teamA?.name ?? 'TBD'} vs ${teamB?.name ?? 'TBD'}`}
      aria-expanded={isSelected}
      onClick={() => onSelect(tie.id)}
    >
      <TeamRow
        team={teamA}
        score={aggregateScore.teamA}
        isWinner={winnerId !== null && teamA?.id === winnerId}
      />

      <span className={styles.divider} />

      <TeamRow
        team={teamB}
        score={aggregateScore.teamB}
        isWinner={winnerId !== null && teamB?.id === winnerId}
      />
    </button>
  );
}
