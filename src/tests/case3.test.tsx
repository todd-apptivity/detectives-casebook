import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Case3ReportGenerator from '../pages/Case3ReportGenerator';

describe('Case 3: Report Generator', () => {
  it('generates a correct report from comma-separated numbers', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Case3ReportGenerator />
      </MemoryRouter>
    );
    await user.type(screen.getByLabelText(/numbers/i), '1, 2, 3, 4, 5');
    await user.click(screen.getByRole('button', { name: /generate report/i }));
    expect(screen.getByText(/Sum:\s*15/)).toBeInTheDocument();
    expect(screen.getByText(/Average:\s*3/)).toBeInTheDocument();
    expect(screen.getByText(/Max:\s*5/)).toBeInTheDocument();
    expect(screen.getByText(/Min:\s*1/)).toBeInTheDocument();
  });
});
