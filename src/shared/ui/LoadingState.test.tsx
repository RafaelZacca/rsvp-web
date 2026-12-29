import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { LoadingState } from './LoadingState';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it('shows its text at once, and announces it after the region is in the page', () => {
  render(<LoadingState />);

  expect(screen.getByText('Loading…')).toBeVisible();
  // Otherwise it would be read twice.
  expect(screen.getByText('Loading…')).toHaveAttribute('aria-hidden', 'true');
  expect(screen.getByRole('status')).toBeEmptyDOMElement();

  act(() => void vi.runAllTimers());
  expect(screen.getByRole('status')).toHaveTextContent('Loading…');
});

it('takes its own text, and announces a new one', () => {
  const { rerender } = render(<LoadingState size="page" text="Loading events…" />);
  act(() => void vi.runAllTimers());
  expect(screen.getByRole('status')).toHaveTextContent('Loading events…');

  rerender(<LoadingState size="page" text="Still loading…" />);
  act(() => void vi.runAllTimers());
  expect(screen.getByRole('status')).toHaveTextContent('Still loading…');
});

it('leaves no timer behind when the content arrives first', () => {
  const { unmount } = render(<LoadingState />);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
