import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Case6TodoList from '../pages/Case6TodoList';

describe('Case 6: Todo List', () => {
  it('deletes a todo when its Delete button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Case6TodoList />
      </MemoryRouter>
    );
    const input = screen.getByPlaceholderText(/new todo/i);
    const addButton = screen.getByRole('button', { name: /^add$/i });

    await user.type(input, 'Buy milk');
    await user.click(addButton);
    expect(screen.getByText('Buy milk')).toBeInTheDocument();

    await user.type(input, 'Walk dog');
    await user.click(addButton);
    expect(screen.getByText('Walk dog')).toBeInTheDocument();

    const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
    await user.click(deleteButtons[0]);

    expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
    expect(screen.getByText('Walk dog')).toBeInTheDocument();
  });
});
