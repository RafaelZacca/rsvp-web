import { type ComponentProps, useId } from 'react';
import { Icon } from './Icon';

// No placeholder: it would disappear as soon as someone types, and it isn't a label.
type InputProps = Omit<ComponentProps<'input'>, 'id' | 'className' | 'placeholder'>;

interface TextInputProps extends InputProps {
  label: string;
  hint?: string;
  /** Says what is wrong and how to fix it. Marks the field as invalid. */
  error?: string;
  /** Adds "(optional)" to the label. Required fields are unmarked. */
  optional?: boolean;
  // The component sets its own description, invalid state and name. Listed here because Omit doesn't
  // stop attributes with a hyphen: TypeScript accepts any of those it doesn't know.
  'aria-describedby'?: never;
  'aria-invalid'?: never;
  'aria-label'?: never;
  'aria-labelledby'?: never;
}

const BASE = 'min-h-12 w-full rounded-control transition-colors';
const DEFAULT = 'border border-border-strong bg-surface px-3.5 py-2 hover:border-primary';
// The padding makes up for the thicker edge, so the text doesn't move.
const INVALID = 'border-2 border-danger bg-surface px-3.25 py-1.75';
const DISABLED =
  'cursor-not-allowed border border-dashed border-border-strong bg-surface-muted px-3.5 py-2 text-text-muted';

export function TextInput({ label, hint, error, optional = false, ...props }: TextInputProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const look = props.disabled ? DISABLED : error ? INVALID : DEFAULT;
  return (
    <div className="flex flex-col gap-1.5 wrap-anywhere">
      <label htmlFor={id} className="font-semibold">
        {label}
        {optional && (
          <>
            {' '}
            <span className="font-normal text-text-muted">(optional)</span>
          </>
        )}
      </label>
      {hint && (
        <p id={hintId} className="text-small text-text-muted">
          {hint}
        </p>
      )}
      <input
        {...props}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined}
        className={`${BASE} ${look}`}
      />
      {error && (
        <p id={errorId} className="flex gap-1.5 text-small font-medium text-danger">
          <Icon name="circle-alert" className="mt-px size-4.5" />
          {error}
        </p>
      )}
    </div>
  );
}
