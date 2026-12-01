import { useMemo, useRef } from 'react';

import type { Bracket } from '../../types/bracket.types.js';
import { sortBracketRounds } from '../../utils/sortBracketRounds.js';
import { getBracketConnections } from '../../utils/getBracketConnections.js';
import { formatSeason } from '../../utils/formatSeason.js';

import { BracketRound } from './BracketRound.js';
import { BracketConnections } from './BracketConnections.js';

type TournamentBracketProps = {
  bracket: Bracket;
};

export function TournamentBracket({ bracket }: TournamentBracketProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const sortedRounds = useMemo(() => sortBracketRounds(bracket.rounds), [bracket.rounds]);

  const connections = useMemo(() => getBracketConnections(sortedRounds), [sortedRounds]);

  return (
    <section className="tournament-bracket">
      <header className="tournament-header">
        <img className="competition-emblem" src={bracket.competition.emblem} alt="" />

        <div>
          <h1>{bracket.competition.name}</h1>
          <p>Season {formatSeason(bracket.season)}</p>
        </div>
      </header>

      {bracket.winner && (
        <div className="tournament-winner">
          <span>Champion</span>

          <img src={bracket.winner.crest} alt="" />

          <strong>{bracket.winner.name}</strong>
        </div>
      )}

      {sortedRounds.length > 0 ? (
        <div className="bracket-scroll">
          <div className="bracket-rounds" ref={containerRef}>
            {sortedRounds.map((round) => (
              <BracketRound key={round.stage} round={round} />
            ))}

            <BracketConnections connections={connections} containerRef={containerRef} />
          </div>
        </div>
      ) : (
        <p className="bracket-empty">Knockout matches are not available yet.</p>
      )}
    </section>
  );
}
