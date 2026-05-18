import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Case4UserSettings from '../pages/Case4UserSettings';

describe('Case 4: User Settings', () => {
  it('preserves other settings when one setting changes', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Case4UserSettings />
      </MemoryRouter>
    );
    const nameInput = screen.getByLabelText(/display name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Sam');
    expect(
      screen.getByText('Hello, Sam. Theme: light. Notifications: on.')
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /toggle theme/i }));
    expect(
      screen.getByText('Hello, Sam. Theme: dark. Notifications: on.')
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /toggle notifications/i }));
    expect(
      screen.getByText('Hello, Sam. Theme: dark. Notifications: off.')
    ).toBeInTheDocument();
  });
});
