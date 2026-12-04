import { useMemo, useRef, useState } from 'react';
import type { Bracket } from '../../../types/bracket.types.js';
import { sortBracketRounds } from '../../../utils/sortBracketRounds.js';
import { getBracketConnections } from '../../../utils/getBracketConnections.js';
import { formatSeason } from '../../../utils/formatSeason.js';
import { BracketRound } from '../BracketRound/BracketRound.js';
import { BracketConnections } from '../BracketConnections/BracketConnections.js';
import { MatchDetails } from '../MatchDetails/MatchDetails.js';
import styles from './TournamentBracket.module.css';

type TournamentBracketProps = {
  bracket: Bracket;
};

export function TournamentBracket({ bracket }: TournamentBracketProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [selectedTieId, setSelectedTieId] = useState<string | null>(null);

  const sortedRounds = useMemo(() => sortBracketRounds(bracket.rounds), [bracket.rounds]);

  const connections = useMemo(() => getBracketConnections(sortedRounds), [sortedRounds]);

  const selectedTie = sortedRounds
    .flatMap((round) => round.ties)
    .find((tie) => tie.id === selectedTieId);

  const handleTieSelect = (tieId: string) => {
    setSelectedTieId((previousId) => (previousId === tieId ? null : tieId));
  };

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
              <BracketRound
                key={round.stage}
                round={round}
                selectedTieId={selectedTieId}
                onTieSelect={handleTieSelect}
              />
            ))}

            <BracketConnections connections={connections} containerRef={containerRef} />
          </div>
        </div>
      ) : (
        <p className={styles.empty}>Knockout matches are not available yet.</p>
      )}

      {selectedTie && <MatchDetails tie={selectedTie} onClose={() => setSelectedTieId(null)} />}
    </section>
  );
}
