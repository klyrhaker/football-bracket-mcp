import { formatSeason } from '../../../utils/formatSeason.js';
import { getSeasonYears } from '../../../utils/getSeasonYears.js';
import { MIN_SEASON, MAX_SEASON } from '../../../constants/football.constants.js';
import styles from './SeasonSelector.module.css';

type SeasonSelectorProps = {
  season: number;
  onSeasonChange: (season: number) => void;
  disabled?: boolean;
};

const seasons = getSeasonYears(MIN_SEASON, MAX_SEASON);

export function SeasonSelector({ season, onSeasonChange, disabled = false }: SeasonSelectorProps) {
  return (
    <label className={styles.selector}>
      <span>Season</span>

      <select
        value={season}
        disabled={disabled}
        onChange={(event) => onSeasonChange(Number(event.target.value))}
      >
        {seasons.map((year) => (
          <option key={year} value={year}>
            {formatSeason(year)}
          </option>
        ))}
      </select>
    </label>
  );
}
