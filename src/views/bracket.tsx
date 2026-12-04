import { useToolInfo, useCallTool } from '../helpers.js';
import { TournamentBracket } from './components/TournamentBracket/TournamentBracket.js';
import { SeasonSelector } from './components/SeasonSelector/SeasonSelector.js';

import '@/index.css';
import styles from './bracket.module.css';

export default function BracketView() {
  const { output } = useToolInfo<'get-bracket'>();

  const { callTool, data, isPending } = useCallTool('get-bracket');

  const bracket = data?.structuredContent?.bracket ?? output?.bracket;

  if (!bracket) {
    return <p className={styles.loading}>Loading tournament bracket...</p>;
  }

  return (
    <main className={styles.view}>
      <SeasonSelector
        season={bracket.season}
        disabled={isPending}
        onSeasonChange={(season) => callTool({ season })}
      />

      {isPending && <p className={styles.loading}>Loading season...</p>}

      <TournamentBracket key={bracket.season} bracket={bracket} />
    </main>
  );
}
