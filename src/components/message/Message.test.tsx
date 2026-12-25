import { render, screen } from '@testing-library/react';
import { Message } from './Message';

describe('Message', () => {
  it('shows the title, the text and the action', () => {
    render(
      <Message
        title="Couldn't load products"
        text="Server error (500). Try again later."
        action={<button type="button">Try again</button>}
      />,
    );

    expect(screen.getByText("Couldn't load products")).toBeInTheDocument();
    expect(screen.getByText('Server error (500). Try again later.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('is not an alert by default', () => {
    render(<Message title="Your cart is empty" />);

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('announces an error as an alert', () => {
    render(<Message tone="error" title="Couldn't load products" />);

    expect(screen.getByRole('alert')).toHaveTextContent("Couldn't load products");
  });
});
