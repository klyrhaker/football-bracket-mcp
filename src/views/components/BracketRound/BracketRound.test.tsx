import { render, screen, fireEvent } from '@testing-library/react';
import { BracketRound } from './BracketRound.js';
import { mockQuarterFinal } from '../../../mocks/fixtures/bracket.js';

describe('BracketRound', () => {
  it('renders the round title', () => {
    render(<BracketRound round={mockQuarterFinal} selectedTieId={null} onTieSelect={vi.fn()} />);

    expect(
      screen.getByRole('heading', {
        name: 'Quarter-finals',
      }),
    ).toBeInTheDocument();
  });

  it('renders all ties', () => {
    render(<BracketRound round={mockQuarterFinal} selectedTieId={null} onTieSelect={vi.fn()} />);

    expect(screen.getAllByRole('button')).toHaveLength(2);
  });

  it('renders teams', () => {
    render(<BracketRound round={mockQuarterFinal} selectedTieId={null} onTieSelect={vi.fn()} />);

    expect(screen.getByText('Arsenal')).toBeInTheDocument();
    expect(screen.getByText('Real Madrid')).toBeInTheDocument();
  });

  it('calls onTieSelect when a tie is clicked', () => {
    const onTieSelect = vi.fn();

    render(
      <BracketRound round={mockQuarterFinal} selectedTieId={null} onTieSelect={onTieSelect} />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Arsenal vs Real Madrid',
      }),
    );

    expect(onTieSelect).toHaveBeenCalledWith(mockQuarterFinal.ties[0].id);
  });
});
