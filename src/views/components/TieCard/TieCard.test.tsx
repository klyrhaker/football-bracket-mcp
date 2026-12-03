import { render, screen, within } from '@testing-library/react';
import { TieCard } from './TieCard.js';
import type { Tie } from '../../../types/bracket.types.js';
import styles from '../TeamRow/TeamRow.module.css';
const mockTie: Tie = {
  id: '57-86',

  teamA: {
    id: 57,
    name: 'Arsenal',
    crest: 'https://crests.football-data.org/57.png',
  },

  teamB: {
    id: 86,
    name: 'Real Madrid',
    crest: 'https://crests.football-data.org/86.png',
  },

  matches: [],

  aggregateScore: {
    teamA: 5,
    teamB: 1,
  },

  winnerId: 57,
};

describe('TieCard', () => {
  test('should render both teams and aggregate score', () => {
    render(<TieCard tie={mockTie} />);

    expect(screen.getByText('Arsenal')).toBeInTheDocument();
    expect(screen.getByText('Real Madrid')).toBeInTheDocument();

    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  test('should display winner indicator for the correct team', () => {
    render(<TieCard tie={mockTie} />);

    const winnerRow = screen.getByLabelText('Winner').closest(`.${styles.teamRow}`);

    expect(winnerRow).not.toBeNull();

    expect(within(winnerRow as HTMLElement).getByText('Arsenal')).toBeInTheDocument();

    expect(screen.getAllByLabelText('Winner')).toHaveLength(1);
  });

  test('should render unfinished tie without a winner', () => {
    render(
      <TieCard
        tie={{
          ...mockTie,
          aggregateScore: {
            teamA: null,
            teamB: null,
          },
          winnerId: null,
        }}
      />,
    );

    expect(screen.getAllByText('–')).toHaveLength(2);
    expect(screen.queryByLabelText('Winner')).not.toBeInTheDocument();
  });
});
