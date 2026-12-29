import { act, createEvent, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, expect, it } from 'vitest';
import { Tabs } from './Tabs';

const tab = (name: string) => screen.getByRole('tab', { name });

function expectSelected(name: string) {
  expect(screen.getByRole('tab', { selected: true })).toBe(tab(name));
  // Only the selected tab is a Tab stop.
  expect(screen.getAllByRole('tab').filter((element) => element.tabIndex === 0)).toEqual([
    tab(name),
  ]);
  // Fails if a second panel shows: hidden ones aren't found by role.
  const panel = screen.getByRole('tabpanel');
  expect(panel).toHaveAccessibleName(name);
  expect(panel).toHaveTextContent(`${name} panel`);
  expect(tab(name)).toHaveAttribute('aria-controls', panel.id);
}

beforeEach(() => {
  render(
    <Tabs
      label="Answers"
      tabs={['First', 'Second', 'Third'].map((label) => ({ label, panel: `${label} panel` }))}
    />
  );
});

it('starts with the first tab, in a named list, with a panel that can take the focus', () => {
  expect(screen.getByRole('tablist', { name: 'Answers' })).toBeVisible();
  expectSelected('First');
  expect(screen.getByRole('tabpanel')).toHaveAttribute('tabindex', '0');
});

it('keeps the content of the hidden panels in the page', () => {
  expect(screen.getByText('Second panel')).not.toBeVisible();
});

it('selects the tab that is clicked', () => {
  act(() => tab('Second').click());
  expectSelected('Second');
});

it('moves and selects with the arrow keys, Home and End, and wraps at the ends', () => {
  tab('First').focus();
  for (const [key, name] of [
    ['ArrowRight', 'Second'],
    ['ArrowLeft', 'First'],
    ['ArrowLeft', 'Third'],
    ['ArrowRight', 'First'],
    ['End', 'Third'],
    ['Home', 'First'],
  ] as const) {
    // False means the page doesn't scroll as well.
    expect(fireEvent.keyDown(document.activeElement!, { key })).toBe(false);
    expectSelected(name);
    expect(tab(name)).toHaveFocus();
  }
});

it.each([
  ['ArrowRight', { altKey: true }],
  ['ArrowRight', { ctrlKey: true }],
  ['ArrowRight', { metaKey: true }],
  ['ArrowRight', { shiftKey: true }],
  ['ArrowDown', {}],
])('leaves %s with %o to the browser', (key, modifiers) => {
  tab('First').focus();
  const event = createEvent.keyDown(tab('First'), { key, ...modifiers });
  fireEvent(tab('First'), event);

  expect(event.defaultPrevented).toBe(false);
  expectSelected('First');
});
