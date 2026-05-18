import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Case1ProfileSaver from '../pages/Case1ProfileSaver';

describe('Case 1: Profile Saver', () => {
  it('shows a success message with the saved name and email', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Case1ProfileSaver />
      </MemoryRouter>
    );
    await user.type(screen.getByLabelText(/^name$/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: /save profile/i }));
    expect(
      screen.getByText('Profile saved: Jane Doe (jane@example.com)')
    ).toBeInTheDocument();
  });
});
