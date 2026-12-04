import { render, screen, fireEvent } from '@testing-library/react';
import { MatchDetails } from './MatchDetails.js';
import { mockTie, mockArsenal, mockRealMadrid } from '../../../mocks/fixtures/bracket.js';

describe('MatchDetails', () => {
  it('renders match details heading', () => {
    render(<MatchDetails tie={mockTie} onClose={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'Match details' })).toBeInTheDocument();
  });

  it('renders aggregate score', () => {
    render(<MatchDetails tie={mockTie} onClose={vi.fn()} />);

    expect(screen.getByText('Aggregate score')).toBeInTheDocument();
    expect(screen.getByText('5 : 1')).toBeInTheDocument();
  });

  it('renders the winner', () => {
    render(<MatchDetails tie={mockTie} onClose={vi.fn()} />);

    expect(screen.getByText('Winner: Arsenal')).toBeInTheDocument();
  });

  it('renders match information', () => {
    render(
      <MatchDetails
        tie={{
          ...mockTie,
          matches: [
            {
              id: 1,
              date: '2025-04-08T19:00:00Z',
              status: 'finished',
              homeTeam: mockArsenal,
              awayTeam: mockRealMadrid,
              score: { home: 3, away: 0 },
              penalties: null,
              winnerId: mockArsenal.id,
            },
          ],
        }}
        onClose={vi.fn()}
      />,
    );

    expect(screen.getByText('Arsenal')).toBeInTheDocument();
    expect(screen.getByText('Real Madrid')).toBeInTheDocument();
    expect(screen.getByText('3 : 0')).toBeInTheDocument();
    expect(screen.getByText('Finished')).toBeInTheDocument();
  });

  it('renders an empty message when matches are unavailable', () => {
    render(<MatchDetails tie={mockTie} onClose={vi.fn()} />);

    expect(screen.getByText('Match information is not available.')).toBeInTheDocument();
  });

  it('calls onClose when the close button is clicked', () => {
    const onClose = vi.fn();

    render(<MatchDetails tie={mockTie} onClose={onClose} />);

    fireEvent.click(screen.getByRole('button', { name: 'Close match details' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
