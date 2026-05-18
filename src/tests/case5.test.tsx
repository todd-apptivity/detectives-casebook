import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Case5NewsletterSignup from '../pages/Case5NewsletterSignup';

describe('Case 5: Newsletter Signup', () => {
  it('shows success and clears the input after clicking Subscribe', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Case5NewsletterSignup />
      </MemoryRouter>
    );
    const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
    await user.type(emailInput, 'test@example.com');
    await user.click(screen.getByRole('button', { name: /subscribe/i }));
    expect(
      screen.getByText(/Subscribed! Check your inbox to confirm\./i)
    ).toBeInTheDocument();
    expect(emailInput).toHaveValue('');
  });
});
