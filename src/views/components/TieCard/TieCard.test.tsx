import { render, screen, fireEvent } from '@testing-library/react';
import { TieCard } from './TieCard.js';
import { mockTie } from '../../../mocks/fixtures/bracket.js';
import styles from '../TeamRow/TeamRow.module.css';
import cardStyles from './TieCard.module.css';

describe('TieCard', () => {
  it('renders both teams', () => {
    render(<TieCard tie={mockTie} isSelected={false} onSelect={vi.fn()} />);

    expect(screen.getByText('Arsenal')).toBeInTheDocument();
    expect(screen.getByText('Real Madrid')).toBeInTheDocument();
  });

  it('renders aggregate scores', () => {
    render(<TieCard tie={mockTie} isSelected={false} onSelect={vi.fn()} />);

    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('highlights the winner', () => {
    render(<TieCard tie={mockTie} isSelected={false} onSelect={vi.fn()} />);

    expect(screen.getByText('Arsenal').closest(`.${styles.teamRow}`)).toHaveClass(styles.winner);
  });

  it('calls onSelect with the tie id when clicked', () => {
    const onSelect = vi.fn();

    render(<TieCard tie={mockTie} isSelected={false} onSelect={onSelect} />);

    fireEvent.click(screen.getByRole('button'));

    expect(onSelect).toHaveBeenCalledWith(mockTie.id);
  });

  it('highlights the selected card', () => {
    render(<TieCard tie={mockTie} isSelected={true} onSelect={vi.fn()} />);

    expect(screen.getByRole('button')).toHaveClass(cardStyles.selected);
  });
});
