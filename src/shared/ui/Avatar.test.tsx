import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Avatar } from './Avatar';

it.each([
  ['maya.lindqvist', 'ML'],
  ['ines_moreau', 'IM'],
  ['Ana Silva', 'AS'],
  ['jo-lee-park', 'JL'],
  ['tobias', 'T'],
  ['_tobias', 'T'],
  ['😀.maya', '😀M'],
])('shows %s as %s, named by the username', (name, letters) => {
  render(<Avatar name={name} />);

  expect(screen.getByRole('img', { name })).toHaveTextContent(new RegExp(`^${letters}$`));
});

it.each(['', ' '])('shows a person icon when there is no username ("%s")', (name) => {
  render(<Avatar name={name} size="large" />);

  const avatar = screen.getByRole('img', { name: 'Unknown user' });
  expect(avatar).toHaveTextContent(/^$/);
  expect(avatar.querySelector('svg')).toBeInTheDocument();
});

it('is hidden from assistive technology next to the name', () => {
  render(<Avatar name="tobias" decorative />);

  expect(screen.queryByRole('img')).not.toBeInTheDocument();
  expect(screen.getByText('T')).toHaveAttribute('aria-hidden', 'true');
});
