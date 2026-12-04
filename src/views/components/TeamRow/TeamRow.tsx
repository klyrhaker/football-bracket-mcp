import type { Team } from '../../../types/bracket.types.js';
import styles from './TeamRow.module.css';

type TeamRowProps = {
  team: Team | null;
  score: number | null;
  isWinner: boolean;
};

export function TeamRow({ team, score, isWinner }: TeamRowProps) {
  return (
    <span className={`${styles.teamRow} ${isWinner ? styles.winner : ''}`}>
      {team?.crest ? (
        <img className={styles.crest} src={team.crest} alt="" loading="lazy" />
      ) : (
        <span className={styles.placeholder} aria-hidden="true" />
      )}

      <span className={styles.name}>{team?.name ?? 'TBD'}</span>

      <span className={styles.score}>{score ?? '–'}</span>

      <span className={styles.indicator}>{isWinner && <span aria-label="Winner">✓</span>}</span>
    </span>
  );
}
