import type { Team } from '../../types/bracket.types.js';

type TeamRowProps = {
  team: Team | null;
  score: number | null;
  isWinner: boolean;
};

export function TeamRow({ team, score, isWinner }: TeamRowProps) {
  return (
    <div className={`team-row${isWinner ? ' team-row--winner' : ''}`}>
      {team?.crest ? (
        <img className="team-row__crest" src={team.crest} alt="" loading="lazy" />
      ) : (
        <span className="team-row__placeholder" aria-hidden="true" />
      )}

      <span className="team-row__name">{team?.name ?? 'TBD'}</span>

      <span className="team-row__score">{score ?? '–'}</span>

      <span className="team-row__indicator">{isWinner && <span aria-label="Winner">✓</span>}</span>
    </div>
  );
}
