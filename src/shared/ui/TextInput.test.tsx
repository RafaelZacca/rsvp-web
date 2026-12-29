import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { TextInput } from './TextInput';

it('is named by its label alone and passes on the input props', () => {
  render(<TextInput label="Title" name="title" defaultValue="Example" />);

  const field = screen.getByRole('textbox', { name: 'Title' });
  expect(field).toHaveValue('Example');
  expect(field).toHaveAttribute('name', 'title');
  expect(field).not.toHaveAttribute('aria-invalid');
  expect(field).not.toHaveAttribute('aria-describedby');
});

it('says when it is optional, and describes itself with the hint', () => {
  render(<TextInput label="Place" hint="Where people should go." optional />);

  expect(screen.getByRole('textbox', { name: 'Place (optional)' })).toHaveAccessibleDescription(
    'Where people should go.'
  );
});

it('is invalid with an error, and describes itself with the hint and the error', () => {
  render(<TextInput label="Title" hint="Keep it short." error="Enter a title." />);

  const field = screen.getByRole('textbox', { name: 'Title' });
  expect(field).toBeInvalid();
  expect(field).toHaveAccessibleDescription('Keep it short. Enter a title.');
  expect(screen.getByText('Enter a title.').querySelector('svg')).toBeInTheDocument();
});

it('can be disabled and still shows its value', () => {
  render(<TextInput label="Title" defaultValue="Example" disabled />);

  const field = screen.getByRole('textbox', { name: 'Title' });
  expect(field).toBeDisabled();
  expect(field).toHaveValue('Example');
});

it('keeps its label and hint apart from those of another field', () => {
  render(
    <>
      <TextInput label="Title" hint="Keep it short." />
      <TextInput label="Place" hint="Where people should go." />
    </>
  );

  expect(screen.getByRole('textbox', { name: 'Place' })).toHaveAccessibleDescription(
    'Where people should go.'
  );
});
