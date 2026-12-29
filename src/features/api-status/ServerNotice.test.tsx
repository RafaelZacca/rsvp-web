import { act, render, screen } from '@testing-library/react';
import { StrictMode } from 'react';
import { beforeEach, expect, it, vi } from 'vitest';
import { checkApi } from './checkApi';
import { ServerNotice } from './ServerNotice';

vi.mock('./checkApi', () => ({ checkApi: vi.fn() }));

const onReconnected = vi.fn();

beforeEach(() => {
  onReconnected.mockReset();
  vi.mocked(checkApi).mockReset();
});

async function show(reachable: boolean) {
  vi.mocked(checkApi).mockResolvedValueOnce(reachable);
  render(<ServerNotice onReconnected={onReconnected} />);
  await act(async () => {});
}

/** Presses "Try again" and leaves the answer pending. */
function retry() {
  let answer!: (reachable: boolean) => void;
  vi.mocked(checkApi).mockReturnValueOnce(new Promise((resolve) => (answer = resolve)));
  const button = screen.getByRole('button', { name: 'Try again' });
  button.focus();
  act(() => button.click());
  return async (reachable: boolean) => {
    answer(reachable);
    await act(async () => {});
  };
}

it('shows nothing while it checks and when the API answers', async () => {
  await show(true);
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('shows and announces that the server cannot be reached', async () => {
  await show(false);
  expect(screen.getByRole('status')).toHaveTextContent('Can’t reach the server');
  expect(screen.getByRole('region', { name: 'Can’t reach the server' })).toHaveTextContent(
    'Check your connection, or try again in a moment.'
  );
});

it('ignores more presses while it tries again, and announces every failure', async () => {
  await show(false);
  for (let attempt = 1; attempt <= 2; attempt++) {
    const answer = retry();
    const button = screen.getByRole('button', { name: 'Trying again…' });
    expect(button).toHaveFocus();
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    vi.mocked(checkApi).mockClear();
    act(() => button.click());
    expect(checkApi).not.toHaveBeenCalled();

    await answer(false);
    expect(screen.getByRole('status')).toHaveTextContent('Still can’t reach the server');
  }
  expect(onReconnected).not.toHaveBeenCalled();
});

it('goes away when the server is back', async () => {
  await show(false);
  await retry()(true);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('Connected again');
  expect(onReconnected).toHaveBeenCalledOnce();
});

it('moves the focus when the pressed button never had it, as in Safari', async () => {
  await show(false);
  const answer = retry();
  screen.getByRole('button').blur();
  await answer(true);
  expect(onReconnected).toHaveBeenCalledOnce();
});

it('leaves the focus alone when it has moved to another control', async () => {
  await show(false);
  const answer = retry();
  const other = document.body.appendChild(document.createElement('button'));
  other.focus();
  await answer(true);
  expect(onReconnected).not.toHaveBeenCalled();
  other.remove();
});

it('ignores the first of the two checks that StrictMode makes', async () => {
  vi.mocked(checkApi).mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  render(
    <StrictMode>
      <ServerNotice onReconnected={onReconnected} />
    </StrictMode>
  );
  await act(async () => {});
  expect(checkApi).toHaveBeenCalledTimes(2);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});
