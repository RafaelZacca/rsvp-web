import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Button } from './Button';
import { EmptyState } from './EmptyState';

it('has a title, a text and hidden artwork', () => {
  render(<EmptyState icon="users" title="Example" text="Example text" />);

  const heading = screen.getByRole('heading', { level: 2, name: 'Example' });
  expect(heading).not.toHaveAttribute('tabindex');
  expect(screen.getByText('Example text')).toBeVisible();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(heading.previousElementSibling).toHaveAttribute('aria-hidden', 'true');
});

it('can be the title of the screen, which takes the focus, and offer an action', () => {
  render(
    <EmptyState
      icon="users"
      headingLevel={1}
      title="Example"
      text="Example text"
      action={<Button>Do it</Button>}
    />
  );

  expect(screen.getByRole('heading', { level: 1, name: 'Example' })).toHaveAttribute(
    'tabindex',
    '-1'
  );
  expect(screen.getByRole('button', { name: 'Do it' })).toBeVisible();
});
