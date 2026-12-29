import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { StatusBadge } from './StatusBadge';

const STATUSES = [
  ['pending', 'Pending'],
  ['accepted', 'Accepted'],
  ['declined', 'Declined'],
  ['maybe', 'Maybe'],
  ['host', 'Host'],
] as const;

it.each(STATUSES)('says "%s" with a word and a hidden icon', (status, word) => {
  const { container } = render(<StatusBadge status={status} />);

  expect(container).toHaveTextContent(new RegExp(`^${word}$`));
  expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
});

it('has a different icon for each status', () => {
  const icons = STATUSES.map(
    ([status]) => render(<StatusBadge status={status} />).container.querySelector('svg')!.innerHTML
  );
  expect(new Set(icons).size).toBe(STATUSES.length);
});
