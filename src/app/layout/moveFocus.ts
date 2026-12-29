let lastInputWasKey = false;

function rememberInput(event: Event) {
  lastInputWasKey = event.type === 'keydown';
}
window.addEventListener('keydown', rememberInput, true);
window.addEventListener('pointerdown', rememberInput, true);

/**
 * Moves the focus from code, with the focus ring only for keyboard users. Left to themselves,
 * browsers disagree: Safari doesn't focus a tapped link, and then shows the ring on what comes next.
 */
export function moveFocus(element?: HTMLElement | null, options?: FocusOptions) {
  element?.focus({ ...options, focusVisible: lastInputWasKey });
}
