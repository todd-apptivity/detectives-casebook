import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import type { ComponentType } from 'react';

// June 15, 2026 is a Monday; June 16, 2026 is a Tuesday.
// Each test re-imports the component so module-level state in the
// helpers file does not leak between tests.

let Case7EventScheduler: ComponentType;

beforeEach(async () => {
  vi.resetModules();
  Case7EventScheduler = (await import('../pages/Case7EventScheduler')).default;
});

const renderCase7 = () =>
  render(
    <MemoryRouter>
      <Case7EventScheduler />
    </MemoryRouter>
  );

const scheduleEvent = async (date: string, time: string) => {
  const user = userEvent.setup();
  const dateInput = screen.getByLabelText(/date/i);
  const timeInput = screen.getByLabelText(/time/i);
  fireEvent.change(dateInput, { target: { value: date } });
  fireEvent.change(timeInput, { target: { value: time } });
  await user.click(screen.getByRole('button', { name: /schedule/i }));
};

describe('Case 7: Event Scheduler', () => {
  it('shows the correct display for an afternoon event', async () => {
    renderCase7();
    await scheduleEvent('2026-06-15', '14:30');
    expect(
      screen.getByText('Event scheduled for Monday, June 15 at 2:30 PM')
    ).toBeInTheDocument();
  });

  it('shows noon as 12:00 PM, not 0:00 PM', async () => {
    renderCase7();
    await scheduleEvent('2026-06-15', '12:00');
    expect(
      screen.getByText('Event scheduled for Monday, June 15 at 12:00 PM')
    ).toBeInTheDocument();
  });

  it('updates the display when a second event is scheduled', async () => {
    renderCase7();
    await scheduleEvent('2026-06-15', '14:30');
    expect(
      screen.getByText('Event scheduled for Monday, June 15 at 2:30 PM')
    ).toBeInTheDocument();
    await scheduleEvent('2026-06-16', '16:45');
    expect(
      screen.getByText('Event scheduled for Tuesday, June 16 at 4:45 PM')
    ).toBeInTheDocument();
  });
});
