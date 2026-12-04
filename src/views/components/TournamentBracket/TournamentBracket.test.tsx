import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { TournamentBracket } from './TournamentBracket.js';
import { mockBracket } from '../../../mocks/fixtures/bracket.js';

describe('TournamentBracket', () => {
  test('should render competition name and season', () => {
    render(<TournamentBracket bracket={mockBracket} />);

    expect(
      screen.getByRole('heading', {
        name: 'UEFA Champions League',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText('Season 2024/25')).toBeInTheDocument();
  });

  test('should render tournament champion', () => {
    render(<TournamentBracket bracket={mockBracket} />);

    expect(screen.getByText('Champion')).toBeInTheDocument();

    expect(screen.getByRole('strong')).toHaveTextContent('PSG');
  });

  test('should render all bracket rounds', () => {
    render(<TournamentBracket bracket={mockBracket} />);

    expect(
      screen.getByRole('heading', {
        name: 'Quarter-finals',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Final',
      }),
    ).toBeInTheDocument();

    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2);

    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  test('should not render champion when winner is missing', () => {
    render(
      <TournamentBracket
        bracket={{
          ...mockBracket,
          winner: null,
        }}
      />,
    );

    expect(screen.queryByText('Champion')).not.toBeInTheDocument();
  });

  test('should render empty state when rounds are missing', () => {
    render(
      <TournamentBracket
        bracket={{
          ...mockBracket,
          rounds: [],
          winner: null,
        }}
      />,
    );

    expect(screen.getByText('Knockout matches are not available yet.')).toBeInTheDocument();

    expect(screen.queryAllByRole('article')).toHaveLength(0);
  });
  test('should open match details when a tie is clicked', async () => {
    const user = userEvent.setup();

    render(<TournamentBracket bracket={mockBracket} />);

    await user.click(
      screen.getByRole('button', {
        name: 'Arsenal vs Real Madrid',
      }),
    );

    expect(screen.getByRole('heading', { name: 'Match details' })).toBeInTheDocument();

    expect(screen.getByText('Winner: Arsenal')).toBeInTheDocument();
  });

  test('should close match details when the same tie is clicked again', async () => {
    const user = userEvent.setup();

    render(<TournamentBracket bracket={mockBracket} />);

    const card = screen.getByRole('button', {
      name: 'Arsenal vs Real Madrid',
    });

    await user.click(card);
    await user.click(card);

    expect(screen.queryByRole('heading', { name: 'Match details' })).not.toBeInTheDocument();
  });

  test('should close match details when the close button is clicked', async () => {
    const user = userEvent.setup();

    render(<TournamentBracket bracket={mockBracket} />);

    await user.click(
      screen.getByRole('button', {
        name: 'Arsenal vs Real Madrid',
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Close match details',
      }),
    );

    expect(screen.queryByRole('heading', { name: 'Match details' })).not.toBeInTheDocument();
  });

  test('should update match details when another tie is selected', async () => {
    const user = userEvent.setup();

    render(<TournamentBracket bracket={mockBracket} />);

    await user.click(
      screen.getByRole('button', {
        name: 'Arsenal vs Real Madrid',
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: 'PSG vs Inter',
      }),
    );

    expect(screen.getByText('Winner: PSG')).toBeInTheDocument();

    expect(screen.queryByText('Winner: Arsenal')).not.toBeInTheDocument();
  });
});
