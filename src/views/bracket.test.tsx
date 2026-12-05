import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useToolInfo, useCallTool } from '../helpers.js';
import { mockBracket } from '../mocks/fixtures/bracket.js';
import BracketView from './bracket.js';

vi.mock('../helpers.js', () => ({
  useToolInfo: vi.fn(),
  useCallTool: vi.fn(),
}));

const callTool = vi.fn();

describe('BracketView', () => {
  beforeEach(() => {
    vi.resetAllMocks();

    vi.mocked(useToolInfo, { partial: true }).mockReturnValue({
      input: { season: 2024 },
      output: { bracket: mockBracket },
      isPending: false,
    });

    vi.mocked(useCallTool, { partial: true }).mockReturnValue({
      callTool,
      isPending: false,
      isError: false,
      data: undefined,
    });
  });

  test('should render initial loading state', () => {
    vi.mocked(useToolInfo, { partial: true }).mockReturnValue({
      input: { season: 2024 },
      output: undefined,
      isPending: true,
    });

    render(<BracketView />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading tournament bracket...');

    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  test('should render tournament bracket', () => {
    render(<BracketView />);

    expect(
      screen.getByRole('heading', {
        name: 'UEFA Champions League',
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole('combobox')).toHaveValue('2024');
  });

  test('should render initial error state', () => {
    vi.mocked(useToolInfo, { partial: true }).mockReturnValue({
      input: { season: 2024 },
      output: undefined,
      isPending: false,
    });

    render(<BracketView />);

    expect(screen.getByRole('alert')).toHaveTextContent('Failed to load tournament bracket.');

    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });

  test('should request another season', async () => {
    const user = userEvent.setup();

    render(<BracketView />);

    await user.selectOptions(screen.getByRole('combobox'), '2025');

    expect(callTool).toHaveBeenCalledWith(
      { season: 2025 },
      expect.objectContaining({
        onSuccess: expect.any(Function),
      }),
    );
  });

  test('should keep bracket visible while loading another season', () => {
    vi.mocked(useCallTool, { partial: true }).mockReturnValue({
      callTool,
      isPending: true,
      isError: false,
      data: undefined,
    });

    render(<BracketView />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading season...');

    expect(screen.getByRole('combobox')).toBeDisabled();

    expect(
      screen.getByRole('heading', {
        name: 'UEFA Champions League',
      }),
    ).toBeInTheDocument();
  });

  test('should keep bracket visible when request fails', () => {
    vi.mocked(useCallTool, { partial: true }).mockReturnValue({
      callTool,
      isPending: false,
      isError: true,
      data: undefined,
    });

    render(<BracketView />);

    expect(screen.getByRole('alert')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'UEFA Champions League',
      }),
    ).toBeInTheDocument();
  });

  test('should retry failed request', async () => {
    const user = userEvent.setup();

    vi.mocked(useCallTool, { partial: true }).mockReturnValue({
      callTool,
      isPending: false,
      isError: true,
      data: undefined,
    });

    render(<BracketView />);

    await user.selectOptions(screen.getByRole('combobox'), '2025');

    await user.click(screen.getByRole('button', { name: 'Retry' }));

    expect(callTool).toHaveBeenCalledTimes(2);

    expect(callTool).toHaveBeenLastCalledWith(
      { season: 2025 },
      expect.objectContaining({
        onSuccess: expect.any(Function),
      }),
    );
  });
});
