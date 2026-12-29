import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

vi.mock('@/features/api-status/checkApi', () => ({ checkApi: () => Promise.resolve(true) }));

// The route is decided when the module loads, so each test loads it again.
beforeEach(() => vi.resetModules());
afterEach(() => vi.unstubAllEnvs());

async function openGallery() {
  const { AppRoutes } = await import('./AppRoutes');
  render(
    <MemoryRouter initialEntries={['/gallery']}>
      <AppRoutes />
    </MemoryRouter>
  );
  return screen.findByRole('heading', { level: 1 });
}

it('opens in the app layout in development, with no navigation item marked', async () => {
  expect(await openGallery()).toHaveTextContent('Component gallery');
  expect(document.title).toBe('Component gallery · RSVP');
  expect(screen.getAllByRole('navigation', { name: 'Main' })).not.toHaveLength(0);
  expect(document.querySelector('[aria-current]')).toBeNull();
});

it('is a page not found in a build', async () => {
  vi.stubEnv('DEV', false);
  expect(await openGallery()).toHaveTextContent('Page not found');
});
