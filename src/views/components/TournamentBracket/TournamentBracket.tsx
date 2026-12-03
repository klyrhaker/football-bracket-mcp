import { useMemo, useRef } from 'react';
import type { Bracket } from '../../../types/bracket.types.js';
import { sortBracketRounds } from '../../../utils/sortBracketRounds.js';
import { getBracketConnections } from '../../../utils/getBracketConnections.js';
import { formatSeason } from '../../../utils/formatSeason.js';
import { BracketRound } from '../BracketRound/BracketRound.js';
import { BracketConnections } from '../BracketConnections/BracketConnections.js';
import styles from './TournamentBracket.module.css';

type TournamentBracketProps = {
  bracket: Bracket;
};

export function TournamentBracket({ bracket }: TournamentBracketProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const sortedRounds = useMemo(() => sortBracketRounds(bracket.rounds), [bracket.rounds]);

  const connections = useMemo(() => getBracketConnections(sortedRounds), [sortedRounds]);

  return (
    <section className={styles.bracket}>
      <header className={styles.header}>
        <img className={styles.emblem} src={bracket.competition.emblem} alt="" />

        <div>
          <h1>{bracket.competition.name}</h1>
          <p>Season {formatSeason(bracket.season)}</p>
        </div>
      </header>

      {bracket.winner && (
        <div className={styles.winner}>
          <span>Champion</span>
          <img src={bracket.winner.crest} alt="" />
          <strong>{bracket.winner.name}</strong>
        </div>
      )}

      {sortedRounds.length > 0 ? (
        <div className={styles.scroll}>
          <div className={styles.rounds} ref={containerRef}>
            {sortedRounds.map((round) => (
              <BracketRound key={round.stage} round={round} />
            ))}

            <BracketConnections connections={connections} containerRef={containerRef} />
          </div>
        </div>
      ) : (
        <p className={styles.empty}>Knockout matches are not available yet.</p>
      )}
    </section>
  );
}
