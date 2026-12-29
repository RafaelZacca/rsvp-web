import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import { Icon, type IconName } from './Icon';

type Variant = 'primary' | 'secondary' | 'danger';

interface Look {
  variant?: Variant;
  icon?: IconName;
}

const BASE =
  'inline-flex min-h-12 min-w-11 items-center justify-center gap-2 rounded-control border px-5 py-2.5 text-center leading-tight font-semibold wrap-anywhere transition-colors';

const VARIANTS: Record<Variant, string> = {
  primary: 'border-transparent bg-primary text-on-primary hover:bg-primary-hover',
  secondary:
    'border-border-strong bg-surface text-primary-hover hover:border-primary hover:bg-primary-soft',
  danger: 'border-transparent bg-danger text-on-danger hover:bg-danger-hover',
};

const DISABLED = 'cursor-not-allowed border-transparent bg-surface-muted text-text-muted';

type ButtonProps = ComponentProps<'button'> & Look & { loading?: boolean };

/** While loading it ignores presses but keeps its focus. Pass the "…ing" label as children. */
export function Button({
  variant = 'primary',
  icon,
  loading = false,
  type = 'button',
  className = '',
  children,
  onClick,
  ...props
}: ButtonProps) {
  const look = props.disabled ? DISABLED : VARIANTS[variant];
  return (
    <button
      {...props}
      type={type}
      aria-disabled={loading || undefined}
      onClick={(event) => {
        if (loading) event.preventDefault();
        else onClick?.(event);
      }}
      className={`${BASE} ${look} ${loading ? 'cursor-progress' : ''} ${className}`}
    >
      {loading ? (
        <Icon name="loader-circle" className="size-5 animate-spin" />
      ) : (
        icon && <Icon name={icon} className="size-5" />
      )}
      {children}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & Look;

/** A link that looks like a button, for a main action that opens another screen. */
export function ButtonLink({
  variant = 'primary',
  icon,
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link {...props} className={`${BASE} ${VARIANTS[variant]} ${className}`}>
      {icon && <Icon name={icon} className="size-5" />}
      {children}
    </Link>
  );
}
