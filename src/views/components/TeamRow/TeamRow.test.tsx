import { render, screen } from '@testing-library/react';
import { TeamRow } from './TeamRow.js';
import type { Team } from '../../../types/bracket.types.js';

const mockTeam: Team = {
  id: 57,
  name: 'Arsenal',
  crest: 'https://crests.football-data.org/57.png',
};

describe('TeamRow', () => {
  test('should render team name, crest and score', () => {
    render(<TeamRow team={mockTeam} score={3} isWinner={false} />);

    expect(screen.getByText('Arsenal')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();

    expect(screen.getByAltText('')).toHaveAttribute('src', mockTeam.crest);
  });

  test('should render zero score', () => {
    render(<TeamRow team={mockTeam} score={0} isWinner={false} />);

    expect(screen.getByText('0')).toBeInTheDocument();
  });

  test('should render placeholders when team and score are missing', () => {
    render(<TeamRow team={null} score={null} isWinner={false} />);

    expect(screen.getByText('TBD')).toBeInTheDocument();
    expect(screen.getByText('–')).toBeInTheDocument();
  });

  test('should render winner indicator', () => {
    render(<TeamRow team={mockTeam} score={3} isWinner={true} />);

    expect(screen.getByLabelText('Winner')).toBeInTheDocument();
  });

  test('should not render winner indicator for non-winning team', () => {
    render(<TeamRow team={mockTeam} score={1} isWinner={false} />);

    expect(screen.queryByLabelText('Winner')).not.toBeInTheDocument();
  });
});
