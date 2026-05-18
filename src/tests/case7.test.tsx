import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Case7EventScheduler from '../pages/Case7EventScheduler';

// Tests assume en-US locale environment.
// June 15, 2026 is a Monday. December 8, 2026 is a Tuesday.
describe('Case 7: Event Scheduler', () => {
  it('shows the correct weekday, day, and 12-hour time for an afternoon event', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Case7EventScheduler />
      </MemoryRouter>
    );
    const dateInput = screen.getByLabelText(/date/i);
    const timeInput = screen.getByLabelText(/time/i);

    fireEvent.change(dateInput, { target: { value: '2026-06-15' } });
    fireEvent.change(timeInput, { target: { value: '14:30' } });
    await user.click(screen.getByRole('button', { name: /schedule/i }));

    expect(
      screen.getByText('Event scheduled for Monday, June 15 at 2:30 PM')
    ).toBeInTheDocument();
  });

  it('zero-pads minutes and handles a morning event on a different date', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Case7EventScheduler />
      </MemoryRouter>
    );
    const dateInput = screen.getByLabelText(/date/i);
    const timeInput = screen.getByLabelText(/time/i);

    fireEvent.change(dateInput, { target: { value: '2026-12-08' } });
    fireEvent.change(timeInput, { target: { value: '09:05' } });
    await user.click(screen.getByRole('button', { name: /schedule/i }));

    expect(
      screen.getByText('Event scheduled for Tuesday, December 8 at 9:05 AM')
    ).toBeInTheDocument();
  });

  it('does not visually clip the scheduled-event text', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Case7EventScheduler />
      </MemoryRouter>
    );
    const dateInput = screen.getByLabelText(/date/i);
    const timeInput = screen.getByLabelText(/time/i);

    fireEvent.change(dateInput, { target: { value: '2026-06-15' } });
    fireEvent.change(timeInput, { target: { value: '14:30' } });
    await user.click(screen.getByRole('button', { name: /schedule/i }));

    const display = screen.getByText(/Event scheduled for/);
    expect(display).not.toHaveStyle({ whiteSpace: 'nowrap' });
    expect(display).not.toHaveStyle({ overflow: 'hidden' });
  });
});
