import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { GalleryPage } from './GalleryPage';

beforeEach(() => {
  vi.useFakeTimers();
  render(
    <MemoryRouter>
      <GalleryPage />
    </MemoryRouter>
  );
});
afterEach(() => vi.useRealTimers());

const section = (name: string) => within(screen.getByRole('region', { name }));

it('has a titled section for each shared component', () => {
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Component gallery');
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)
  ).toEqual([
    'Button',
    'Empty state',
    'Card',
    'Status badge',
    'Tabs',
    'Text input',
    'Avatar',
    'Loading state',
  ]);
});

it('repeats no id, also with several tab lists and fields', () => {
  const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
  expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
});

it('runs the action of the button demo once, however often it is pressed', () => {
  const button = section('Button').getByRole('button', { name: 'Save example' });
  fireEvent.click(button);
  fireEvent.click(button);

  expect(button).toHaveAccessibleName('Saving example…');
  expect(button).toHaveAttribute('aria-disabled', 'true');
  expect(section('Button').getByText('Times run: 1')).toBeVisible();

  act(() => void vi.runAllTimers());
  expect(button).toHaveAccessibleName('Save example');
});

it('makes a loading state appear and go away', () => {
  const loading = section('Loading state');
  const before = loading.getAllByRole('status').length;
  fireEvent.click(loading.getByRole('button', { name: 'Show loading state' }));
  expect(loading.getAllByRole('status')).toHaveLength(before + 1);

  fireEvent.click(loading.getByRole('button', { name: 'Hide loading state' }));
  expect(loading.getAllByRole('status')).toHaveLength(before);
});
