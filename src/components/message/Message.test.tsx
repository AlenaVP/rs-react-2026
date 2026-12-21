import { render, screen } from '@testing-library/react';
import { Message } from './Message';

describe('Message', () => {
  it('shows the title, the text and the action', () => {
    render(
      <Message
        title="No characters match “zzz”"
        text="Check the spelling."
        action={<button type="button">Clear search</button>}
      />,
    );

    expect(screen.getByText('No characters match “zzz”')).toBeInTheDocument();
    expect(screen.getByText('Check the spelling.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Clear search' })).toBeInTheDocument();
  });

  it('is not an alert by default', () => {
    render(<Message title="Nothing here" />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('announces an error as an alert', () => {
    render(<Message tone="error" title="Couldn’t load characters" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Couldn’t load characters');
  });
});
