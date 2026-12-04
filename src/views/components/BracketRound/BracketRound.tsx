import type {
  BracketRound as BracketRoundType,
  BracketStage,
} from '../../../types/bracket.types.js';
import { TieCard } from '../TieCard/TieCard.js';
import styles from './BracketRound.module.css';

type BracketRoundProps = {
  round: BracketRoundType;
  selectedTieId: string | null;
  onTieSelect: (tieId: string) => void;
};

const STAGE_LABELS: Record<BracketStage, string> = {
  PLAYOFFS: 'Knockout play-offs',
  ROUND_OF_32: 'Round of 32',
  ROUND_OF_16: 'Round of 16',
  QUARTER_FINALS: 'Quarter-finals',
  SEMI_FINALS: 'Semi-finals',
  FINAL: 'Final',
};

export function BracketRound({ round, selectedTieId, onTieSelect }: BracketRoundProps) {
  return (
    <section className={styles.round}>
      <h2 className={styles.title}>{STAGE_LABELS[round.stage]}</h2>

      <div className={styles.ties}>
        {round.ties.map((tie) => (
          <TieCard
            key={tie.id}
            tie={tie}
            isSelected={selectedTieId === tie.id}
            onSelect={onTieSelect}
          />
        ))}
      </div>
    </section>
  );
}
