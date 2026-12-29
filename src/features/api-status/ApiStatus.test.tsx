import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { ApiStatus } from './ApiStatus';
import { checkApi } from './checkApi';

vi.mock('./checkApi', () => ({ checkApi: vi.fn() }));

it('shows that it is checking until the answer arrives', () => {
  vi.mocked(checkApi).mockReturnValue(new Promise(() => undefined));
  render(<ApiStatus />);
  expect(screen.getByRole('status')).toHaveTextContent('Checking the API…');
});

it.each([
  [true, 'API reachable'],
  [false, 'API unreachable'],
])('when checkApi gives %s, shows "%s"', async (reachable, label) => {
  vi.mocked(checkApi).mockResolvedValue(reachable);
  render(<ApiStatus />);
  expect(await screen.findByText(label)).toBeVisible();
});
