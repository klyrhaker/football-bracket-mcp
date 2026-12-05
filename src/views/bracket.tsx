import { useState } from 'react';
import { useToolInfo, useCallTool } from '../helpers.js';
import type { Bracket } from '../types/bracket.types.js';
import { MIN_SEASON } from '../constants/football.constants.js';
import { TournamentBracket } from './components/TournamentBracket/TournamentBracket.js';
import { SeasonSelector } from './components/SeasonSelector/SeasonSelector.js';
import { RequestError } from './components/RequestError/RequestError.js';
import '@/index.css';
import styles from './bracket.module.css';

export default function BracketView() {
  const { input, output, isPending: isInitialPending } = useToolInfo<'get-bracket'>();

  const { callTool, isPending, isError, data } = useCallTool('get-bracket');

  const [loadedBracket, setLoadedBracket] = useState<Bracket | null>(null);

  const [requestedSeason, setRequestedSeason] = useState<number | null>(null);

  const bracket = loadedBracket ?? output?.bracket;

  const season = requestedSeason ?? bracket?.season ?? input?.season ?? MIN_SEASON;

  const hasError =
    isError || data?.isError === true || (!bracket && !isInitialPending && !isPending);

  const handleSeasonChange = (season: number) => {
    setRequestedSeason(season);

    callTool(
      { season },
      {
        onSuccess: (result) => {
          if (!result.isError && result.structuredContent?.bracket) {
            setLoadedBracket(result.structuredContent.bracket);
          }
        },
      },
    );
  };

  return (
    <main className={styles.view}>
      <SeasonSelector
        season={season}
        disabled={isInitialPending || isPending}
        onSeasonChange={handleSeasonChange}
      />

      {(isInitialPending || isPending) && (
        <p className={styles.loading} role="status">
          {bracket ? 'Loading season...' : 'Loading tournament bracket...'}
        </p>
      )}

      {hasError && !isInitialPending && !isPending && (
        <RequestError
          message="Failed to load tournament bracket. Please try again."
          onRetry={() => handleSeasonChange(season)}
        />
      )}

      {bracket && <TournamentBracket key={bracket.season} bracket={bracket} />}
    </main>
  );
}
