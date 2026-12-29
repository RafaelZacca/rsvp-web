import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import { Button } from './Button';
import { Card } from './Card';

it('is one link named by its title when it leads somewhere', () => {
  render(
    <MemoryRouter>
      <Card title="Example event" to="/events/1">
        Example content
      </Card>
    </MemoryRouter>
  );

  const heading = screen.getByRole('heading', { level: 2, name: 'Example event' });
  expect(screen.getAllByRole('link')).toHaveLength(1);
  expect(within(heading).getByRole('link', { name: 'Example event' })).toHaveAttribute(
    'href',
    '/events/1'
  );
});

it('has separate actions and no link when it is static', () => {
  render(
    <Card
      title="Example event"
      headingLevel={3}
      tone="accent"
      actions={
        <>
          <Button>Accept</Button>
          <Button>Decline</Button>
        </>
      }
    >
      Example content
    </Card>
  );

  expect(screen.getByRole('heading', { level: 3, name: 'Example event' })).toBeVisible();
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
  expect(screen.getByRole('article')).not.toHaveAttribute('tabindex');
  expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual([
    'Accept',
    'Decline',
  ]);
});
