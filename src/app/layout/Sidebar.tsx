import { Link } from 'react-router';
import { ButtonLink } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import {
  AGENDA,
  CREATE_EVENT,
  FRIENDS,
  HOME,
  NOTIFICATIONS,
  PROFILE,
  useCurrentDestination,
} from './destinations';
import { Wordmark } from './Wordmark';

/** Desktop only. */
export function Sidebar() {
  const current = useCurrentDestination();
  return (
    <header className="sticky top-0 hidden h-dvh w-3xs shrink-0 flex-col gap-5 overflow-y-auto border-r border-border bg-surface px-4 py-5 desktop:flex">
      <Wordmark />
      <ButtonLink
        to={CREATE_EVENT.path}
        icon={CREATE_EVENT.icon}
        aria-current={current === CREATE_EVENT ? 'page' : undefined}
      >
        {CREATE_EVENT.label}
      </ButtonLink>
      <nav aria-label="Main">
        <ul className="flex flex-col gap-1">
          {[HOME, AGENDA, FRIENDS, NOTIFICATIONS, PROFILE].map((to) => (
            <li key={to.path}>
              {/* Forced-colours mode replaces the marker's colour, but not a system one. */}
              <Link
                to={to.path}
                aria-current={current === to ? 'page' : undefined}
                className="relative flex min-h-12 items-center gap-3 rounded-control px-3.5 py-2 font-medium text-text-muted transition-colors before:absolute before:inset-y-2.5 before:left-0 before:w-1 before:rounded-full hover:bg-surface-muted hover:text-text focus-visible:-outline-offset-3 aria-[current]:bg-primary-soft aria-[current]:font-bold aria-[current]:text-primary-hover aria-[current]:before:bg-primary forced-colors:aria-[current]:before:bg-[CanvasText]"
              >
                <Icon name={to.icon} />
                {to.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
