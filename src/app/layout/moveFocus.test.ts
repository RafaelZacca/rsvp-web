import { fireEvent } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { moveFocus } from './moveFocus';

const { body } = document;
const pointer = () => fireEvent.pointerDown(body);
const press = (...keys: KeyboardEventInit[]) => keys.forEach((key) => fireEvent.keyDown(body, key));

function ringAfterMoving() {
  const focus = vi.spyOn(body, 'focus');
  moveFocus(body);
  return focus.mock.lastCall?.[0]?.focusVisible;
}

const ALT = { key: 'Alt', altKey: true };
const CONTROL = { key: 'Control', ctrlKey: true };
const META = { key: 'Meta', metaKey: true };
const SHIFT = { key: 'Shift', shiftKey: true };

it.each([
  { name: 'Alt', keys: [ALT] },
  { name: 'Control', keys: [CONTROL] },
  { name: 'Meta', keys: [META] },
  { name: 'Shift', keys: [SHIFT] },
  { name: 'Cmd+C', keys: [META, { key: 'c', metaKey: true }] },
  { name: 'Ctrl+C', keys: [CONTROL, { key: 'c', ctrlKey: true }] },
])('does not take $name for keyboard use, nor for pointer use', ({ keys }) => {
  pointer();
  press(...keys);
  expect(ringAfterMoving()).toBe(false);

  press({ key: 'Tab' }, ...keys);
  expect(ringAfterMoving()).toBe(true);
});

it.each([
  { name: 'Option+Tab', keys: [ALT, { key: 'Tab', altKey: true }] },
  { name: 'Shift+Tab', keys: [SHIFT, { key: 'Tab', shiftKey: true }] },
])('takes $name for keyboard use', ({ keys }) => {
  pointer();
  press(...keys);
  expect(ringAfterMoving()).toBe(true);
});
