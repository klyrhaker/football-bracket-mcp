import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { RequestError } from './RequestError.js';

describe('RequestError', () => {
  test('should render an error message', () => {
    render(<RequestError message="Failed to load tournament bracket." onRetry={vi.fn()} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Failed to load tournament bracket.');
  });

  test('should call onRetry when retry button is clicked', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    render(<RequestError message="Failed to load tournament bracket." onRetry={onRetry} />);

    await user.click(screen.getByRole('button', { name: 'Retry' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
