import { act, render, screen, waitFor } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { App } from './App';

vi.mock('@/features/api-status/checkApi', () => ({
  checkApi: vi.fn().mockResolvedValue(true),
}));

it('goes back without touching the scroll position, which the browser restores', async () => {
  const scrollTo = vi.fn();
  vi.stubGlobal('scrollTo', scrollTo);
  render(<App />);
  await act(async () => {});
  act(() => screen.getAllByRole('link', { name: 'Friends' })[0]!.click());
  expect(window.location.pathname).toBe('/friends');
  scrollTo.mockClear();
  const focus = vi.spyOn(HTMLElement.prototype, 'focus');

  act(() => window.history.back());

  await waitFor(() =>
    expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toHaveFocus()
  );
  expect(scrollTo).not.toHaveBeenCalled();
  expect(focus).toHaveBeenCalledExactlyOnceWith({ preventScroll: true, focusVisible: false });
});
