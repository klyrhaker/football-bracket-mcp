import { useToolInfo } from '../helpers.js';

import '@/index.css';

export default function BracketView() {
  const { output } = useToolInfo<'get-bracket'>();

  const bracket = output?.bracket;

  if (!bracket) {
    return <p>Loading tournament bracket...</p>;
  }

  return (
    <main>
      <h1>{bracket.competition.name}</h1>

      <p>Season: {bracket.season}</p>

      <p>Winner: {bracket.winner?.name ?? 'Not determined'}</p>

      {bracket.rounds.map((round) => (
        <section key={round.stage}>
          <h2>{round.stage}</h2>

          {round.ties.map((tie) => (
            <div key={tie.id}>
              <span>{tie.teamA?.name ?? 'TBD'}</span>

              <span>
                {' '}
                {tie.aggregateScore.teamA ?? '-'} :{tie.aggregateScore.teamB ?? '-'}{' '}
              </span>

              <span>{tie.teamB?.name ?? 'TBD'}</span>
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}
