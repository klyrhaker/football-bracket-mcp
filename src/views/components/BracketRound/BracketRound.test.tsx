import { render, screen } from '@testing-library/react';

import { BracketRound } from './BracketRound.js';
import { mockQuarterFinal } from '../../../mocks/fixtures/bracket.js';

describe('BracketRound', () => {
  test('should render stage title', () => {
    render(<BracketRound round={mockQuarterFinal} />);

    expect(
      screen.getByRole('heading', {
        name: 'Quarter-finals',
      }),
    ).toBeInTheDocument();
  });

  test('should render all ties', () => {
    render(<BracketRound round={mockQuarterFinal} />);

    expect(screen.getAllByRole('article')).toHaveLength(2);

    expect(screen.getByText('Arsenal')).toBeInTheDocument();
    expect(screen.getByText('Real Madrid')).toBeInTheDocument();
    expect(screen.getByText('PSG')).toBeInTheDocument();
    expect(screen.getByText('Inter')).toBeInTheDocument();
  });

  test('should render empty round without ties', () => {
    render(
      <BracketRound
        round={{
          ...mockQuarterFinal,
          ties: [],
        }}
      />,
    );

    expect(
      screen.getByRole('heading', {
        name: 'Quarter-finals',
      }),
    ).toBeInTheDocument();

    expect(screen.queryAllByRole('article')).toHaveLength(0);
  });
});
