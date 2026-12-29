import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it, vi } from 'vitest';
import { Button, ButtonLink } from './Button';

it('is a plain button that runs its action', () => {
  const onClick = vi.fn();
  render(
    <Button icon="plus" onClick={onClick}>
      Save event
    </Button>
  );
  const button = screen.getByRole('button', { name: 'Save event' });
  button.click();
  expect(onClick).toHaveBeenCalledOnce();
  expect(button).toHaveAttribute('type', 'button');
  expect(button).not.toHaveAttribute('aria-disabled');
});

it('ignores presses while loading, also as a submit button, and can keep the focus', () => {
  const onClick = vi.fn();
  const onSubmit = vi.fn();
  render(
    <form onSubmit={onSubmit}>
      <Button type="submit" loading onClick={onClick}>
        Saving…
      </Button>
    </form>
  );
  const button = screen.getByRole('button', { name: 'Saving…' });
  button.focus();
  button.click();
  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(button).toHaveFocus();
});

it('can be disabled', () => {
  render(
    <Button variant="danger" disabled>
      Delete event
    </Button>
  );
  expect(screen.getByRole('button', { name: 'Delete event' })).toBeDisabled();
});

it('has a link version for opening a screen', () => {
  render(
    <MemoryRouter>
      <ButtonLink to="/events/new">Create event</ButtonLink>
    </MemoryRouter>
  );
  expect(screen.getByRole('link', { name: 'Create event' })).toHaveAttribute('href', '/events/new');
});
