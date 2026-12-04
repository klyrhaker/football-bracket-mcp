import type { Tie, MatchStatus } from '../../../types/bracket.types.js';
import styles from './MatchDetails.module.css';

type MatchDetailsProps = {
  tie: Tie;
  onClose: () => void;
};

const STATUS_LABELS: Record<MatchStatus, string> = {
  scheduled: 'Scheduled',
  live: 'Live',
  finished: 'Finished',
  postponed: 'Postponed',
  cancelled: 'Cancelled',
  unknown: 'Unknown',
};

export function MatchDetails({ tie, onClose }: MatchDetailsProps) {
  const { teamA, teamB, matches, aggregateScore, winnerId } = tie;

  const winner = winnerId === null ? null : [teamA, teamB].find((team) => team?.id === winnerId);

  return (
    <section className={styles.details}>
      <header className={styles.header}>
        <h2>Match details</h2>

        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close match details"
        >
          ×
        </button>
      </header>

      <div className={styles.matches}>
        {matches.map((match) => (
          <article key={match.id} className={styles.match}>
            <div className={styles.meta}>
              <time dateTime={match.date}>
                {new Date(match.date).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>

              <span>{STATUS_LABELS[match.status]}</span>
            </div>

            <div className={styles.matchRow}>
              <div className={styles.team}>
                {match.homeTeam?.crest && <img src={match.homeTeam.crest} alt="" />}

                <span>{match.homeTeam?.name ?? 'TBD'}</span>
              </div>

              <strong className={styles.score}>
                {match.score.home ?? '–'} : {match.score.away ?? '–'}
              </strong>

              <div className={styles.team}>
                {match.awayTeam?.crest && <img src={match.awayTeam.crest} alt="" />}

                <span>{match.awayTeam?.name ?? 'TBD'}</span>
              </div>
            </div>

            {match.penalties && (
              <p className={styles.penalties}>
                Penalties: {match.penalties.home ?? '–'} : {match.penalties.away ?? '–'}
              </p>
            )}
          </article>
        ))}

        {matches.length === 0 && (
          <p className={styles.empty}>Match information is not available.</p>
        )}
      </div>

      <footer className={styles.summary}>
        <div className={styles.aggregate}>
          <span>Aggregate score</span>

          <strong>
            {aggregateScore.teamA ?? '–'} : {aggregateScore.teamB ?? '–'}
          </strong>
        </div>

        <p className={styles.aggregateTeams}>
          {teamA?.name ?? 'TBD'} — {teamB?.name ?? 'TBD'}
        </p>

        {winner && <p className={styles.winner}>Winner: {winner.name}</p>}
      </footer>
    </section>
  );
}
