import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('starts with the given value', () => {
    render(<SearchBar initialValue="rick" onSearch={vi.fn()} />);
    expect(screen.getByRole('searchbox', { name: 'Search by name' })).toHaveValue('rick');
  });

  it('submits the trimmed value with Enter', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar initialValue="" onSearch={onSearch} />);

    await user.type(screen.getByRole('searchbox'), '  morty {Enter}');

    expect(onSearch).toHaveBeenCalledWith('morty');
  });

  it('submits an empty value to clear the search', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar initialValue="rick" onSearch={onSearch} />);

    await user.clear(screen.getByRole('searchbox'));
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith('');
  });
});
