import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, expect, it, vi } from 'vitest';
import { checkApi } from '@/features/api-status/checkApi';
import { AppRoutes } from './AppRoutes';

vi.mock('@/features/api-status/checkApi', () => ({ checkApi: vi.fn() }));

const scrollTo = vi.fn();

beforeEach(() => {
  scrollTo.mockReset();
  vi.stubGlobal('scrollTo', scrollTo);
  vi.mocked(checkApi).mockReset().mockResolvedValue(true);
});

async function open(...history: string[]) {
  render(
    <MemoryRouter initialEntries={history}>
      <AppRoutes />
    </MemoryRouter>
  );
  await act(async () => {});
}

// Without styles both arrangements are in the page: the header and the bar, and the sidebar.
const sidebar = () => screen.getAllByRole('banner')[1]!;
const header = () => screen.getAllByRole('banner')[0]!;
const bar = () => screen.getAllByRole('navigation', { name: 'Main' })[1]!;
const link = (area: HTMLElement, name: string) => within(area).getByRole('link', { name });
const click = (element: HTMLElement) => act(() => element.click());

it.each([
  ['/', 'Home'],
  ['/agenda', 'Agenda'],
  ['/friends', 'Friends'],
  ['/notifications', 'Notifications'],
  ['/profile', 'Profile'],
  ['/events/new', 'Create event'],
])('opens %s directly as "%s", not available yet', async (path, title) => {
  await open(path);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title);
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Not available yet');
  expect(document.title).toBe(`${title} · RSVP`);
  expect(link(sidebar(), title)).toHaveAttribute('aria-current', 'page');
  // The first Tab stop is the skip link, so nothing takes the focus on the first load.
  expect(document.body).toHaveFocus();
});

it('shows "page not found" at an unknown address, with a way back to Home', async () => {
  await open('/nope');

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Page not found');
  expect(document.title).toBe('Page not found · RSVP');
  expect(document.querySelector('[aria-current]')).toBeNull();

  click(screen.getByRole('link', { name: 'Go to Home' }));
  expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toHaveFocus();
});

it('moves to the top and to the title of the new screen', async () => {
  await open('/');
  click(link(bar(), 'Friends'));

  expect(screen.getByRole('heading', { level: 1, name: 'Friends' })).toHaveFocus();
  expect(scrollTo).toHaveBeenCalledExactlyOnceWith(0, 0);
});

it.each([
  { input: 'a key', before: fireEvent.pointerDown, press: fireEvent.keyDown, focusVisible: true },
  {
    input: 'a pointer',
    before: fireEvent.keyDown,
    press: fireEvent.pointerDown,
    focusVisible: false,
  },
])(
  'asks for the focus ring to be $focusVisible after $input',
  async ({ before, press, focusVisible }) => {
    vi.mocked(checkApi).mockResolvedValueOnce(false);
    await open('/');
    const focus = vi.spyOn(HTMLElement.prototype, 'focus');

    for (const control of [
      link(bar(), 'Friends'),
      screen.getByRole('link', { name: 'Skip to content' }),
      screen.getByRole('button', { name: 'Try again' }),
    ]) {
      control.focus();
      focus.mockClear();
      // Only the last input counts.
      before(control);
      press(control);
      click(control);
      await act(async () => {});
      expect(focus).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ focusVisible }));
    }
  }
);

it('marks Home as the current section, not the current page, on Agenda', async () => {
  await open('/');
  click(link(header(), 'Agenda'));

  expect(link(bar(), 'Home')).toHaveAttribute('aria-current', 'true');
  click(link(header(), 'Home'));
  expect(link(bar(), 'Home')).toHaveAttribute('aria-current', 'page');
});

it('marks only Create on the create event screen', async () => {
  await open('/events/new');

  expect(link(bar(), 'Create event')).toHaveAttribute('aria-current', 'page');
  expect(link(bar(), 'Home')).not.toHaveAttribute('aria-current');
});

it('skips to the content without changing the address', async () => {
  await open('/friends');
  click(screen.getByRole('link', { name: 'Skip to content' }));

  expect(screen.getByRole('main')).toHaveFocus();
  // jsdom follows a link in a later task, so the address would only change then.
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(window.location.hash).toBe('');
});

it('checks the API once, keeps the notice between screens and goes to the title after it', async () => {
  vi.mocked(checkApi).mockResolvedValueOnce(false);
  await open('/');
  click(link(bar(), 'Friends'));

  expect(checkApi).toHaveBeenCalledTimes(1);
  const retry = screen.getByRole('button', { name: 'Try again' });
  retry.focus();
  click(retry);
  await act(async () => {});

  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1, name: 'Friends' })).toHaveFocus();
});
