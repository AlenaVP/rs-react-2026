import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ErrorTrigger } from '../error-trigger/ErrorTrigger';
import { ErrorBoundary } from './ErrorBoundary';

function silenceConsoleError() {
  return vi.spyOn(console, 'error').mockImplementation(() => {});
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('ErrorBoundary', () => {
  it('renders its children when nothing fails', () => {
    render(
      <ErrorBoundary>
        <p>Content</p>
      </ErrorBoundary>,
    );
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('shows the fallback and logs the error when a child throws', async () => {
    const consoleError = silenceConsoleError();
    const user = userEvent.setup();
    render(
      <ErrorBoundary>
        <ErrorTrigger />
      </ErrorBoundary>,
    );

    await user.click(screen.getByRole('button', { name: 'Throw test error' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
    expect(consoleError).toHaveBeenCalledWith(
      'ErrorBoundary caught an error:',
      expect.objectContaining({ message: 'Test error from ErrorTrigger' }),
      expect.any(String),
    );
  });

  it('renders the children again after Try again', async () => {
    silenceConsoleError();
    const user = userEvent.setup();
    render(
      <ErrorBoundary>
        <ErrorTrigger />
      </ErrorBoundary>,
    );
    await user.click(screen.getByRole('button', { name: 'Throw test error' }));

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Throw test error' })).toBeInTheDocument();
  });
});
