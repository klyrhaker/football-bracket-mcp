import { render, screen, fireEvent } from '@testing-library/react';
import { SeasonSelector } from './SeasonSelector.js';

describe('SeasonSelector', () => {
  test('should render selected season', () => {
    render(<SeasonSelector season={2024} onSeasonChange={vi.fn()} />);

    expect(screen.getByRole('combobox')).toHaveValue('2024');
  });

  test('should call onSeasonChange when season changes', () => {
    const onSeasonChange = vi.fn();

    render(<SeasonSelector season={2024} onSeasonChange={onSeasonChange} />);

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: '2025' },
    });

    expect(onSeasonChange).toHaveBeenCalledWith(2025);
  });

  test('should disable season selector', () => {
    render(<SeasonSelector season={2024} onSeasonChange={vi.fn()} disabled />);

    expect(screen.getByRole('combobox')).toBeDisabled();
  });
});
