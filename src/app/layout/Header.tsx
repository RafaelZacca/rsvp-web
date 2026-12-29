import { Link } from 'react-router';
import { Icon } from '@/shared/ui/Icon';
import { AGENDA, HOME, useCurrentDestination } from './destinations';
import { Wordmark } from './Wordmark';

const LINK =
  'inline-flex min-h-11 items-center gap-1.5 rounded-control px-2.5 py-1 font-semibold text-primary transition-colors hover:bg-primary-soft hover:text-primary-hover';

/** Phones only. */
export function Header() {
  const current = useCurrentDestination();
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-surface pt-[env(safe-area-inset-top)] pr-[max(--spacing(2),env(safe-area-inset-right))] pl-[max(--spacing(2),env(safe-area-inset-left))] short:static desktop:hidden">
      <div className="mx-auto flex min-h-14 max-w-3xl flex-wrap items-center justify-between gap-2">
        {current?.parent ? (
          <Link to={current.parent.path} className={LINK}>
            <Icon name="chevron-left" className="size-5" />
            {current.parent.label}
          </Link>
        ) : (
          <Wordmark />
        )}
        {current === HOME && (
          <Link to={AGENDA.path} className={LINK}>
            <Icon name={AGENDA.icon} className="size-5" />
            {AGENDA.label}
          </Link>
        )}
      </div>
    </header>
  );
}
