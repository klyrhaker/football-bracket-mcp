import { useToolInfo, useCallTool } from '../helpers.js';

import { TournamentBracket } from './components/TournamentBracket.js';
import { SeasonSelector } from './components/SeasonSelector.js';

import '@/index.css';
import './bracket.css';

export default function BracketView() {
  const { output } = useToolInfo<'get-bracket'>();

  const { callTool, data, isPending } = useCallTool('get-bracket');

  const bracket = data?.structuredContent?.bracket ?? output?.bracket;

  if (!bracket) {
    return <p className="bracket-loading">Loading tournament bracket...</p>;
  }

  return (
    <main className="bracket-view">
      <SeasonSelector
        season={bracket.season}
        disabled={isPending}
        onSeasonChange={(season) => callTool({ season })}
      />

      {isPending && <p className="bracket-loading">Loading season...</p>}

      <TournamentBracket bracket={bracket} />
    </main>
  );
}
