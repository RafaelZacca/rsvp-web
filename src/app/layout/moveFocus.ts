const MODIFIERS = ['Alt', 'Control', 'Meta', 'Shift'];

let lastInputWasKey = false;

window.addEventListener('pointerdown', () => (lastInputWasKey = false), true);
window.addEventListener(
  'keydown',
  ({ key, ctrlKey, metaKey }) => {
    // Pointer users press modifiers and shortcuts such as Cmd+C too, so these change nothing.
    // Option isn't in the check, because Safari reaches links with Option+Tab.
    if (ctrlKey || metaKey || MODIFIERS.includes(key)) return;
    lastInputWasKey = true;
  },
  true
);

/**
 * Moves the focus from code, with the focus ring only for keyboard users. Left to themselves,
 * browsers disagree: Safari doesn't focus a tapped link, and then shows the ring on what comes next.
 */
export function moveFocus(element?: HTMLElement | null, options?: FocusOptions) {
  element?.focus({ ...options, focusVisible: lastInputWasKey });
}
