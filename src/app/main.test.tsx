import { act, screen } from '@testing-library/react';
import { registerSW } from 'virtual:pwa-register';
import { beforeEach, expect, it, vi } from 'vitest';

vi.mock('virtual:pwa-register', () => ({ registerSW: vi.fn() }));

beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
});

it('renders the app and registers the service worker', async () => {
  document.body.innerHTML = '<div id="root"></div>';

  await act(() => import('./main'));

  expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeVisible();
  expect(registerSW).toHaveBeenCalledWith({ immediate: true });
});

it('fails with a clear error when the root element is missing', async () => {
  document.body.innerHTML = '';

  await expect(import('./main')).rejects.toThrow('index.html has no #root element');
});
