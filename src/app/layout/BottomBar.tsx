import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Icon } from '@/shared/ui/Icon';
import {
  CREATE_EVENT,
  type Destination,
  FRIENDS,
  HOME,
  NOTIFICATIONS,
  PROFILE,
  useCurrentDestination,
} from './destinations';

// Below 11.5rem, such as 320 px with text at 200%, the labels only fit if any of them may break.
const ITEM =
  'group flex h-full min-h-15 flex-col items-center gap-0.5 rounded-control pt-2 pb-1.5 text-center text-caption hover:text-primary aria-[current]:font-semibold aria-[current]:text-primary max-[11.5rem]:wrap-anywhere';

function Label({ children }: { children: ReactNode }) {
  // Padding holds the underline's place on the other items. A transparent border would show up in
  // forced-colours mode (Windows high contrast) and mark every item as the current one.
  return (
    <span className="min-w-11 pb-1.75 group-aria-[current]:border-b-3 group-aria-[current]:border-primary group-aria-[current]:pb-1">
      {children}
    </span>
  );
}

function Item({ to, children = to.label }: { to: Destination; children?: ReactNode }) {
  const current = useCurrentDestination();
  // Agenda is reached from Home, so there Home is the current section but not the current page.
  const section = current?.parent === to && current !== CREATE_EVENT;
  return (
    <Link
      to={to.path}
      // Without it, the optional line break splits the name: "Notifi cations".
      aria-label={to.label}
      aria-current={current === to ? 'page' : section || undefined}
      className={`${ITEM} min-w-min flex-auto text-text-muted focus-visible:-outline-offset-3`}
    >
      <Icon name={to.icon} />
      <Label>{children}</Label>
    </Link>
  );
}

/** Phones only. */
export function BottomBar() {
  const current = useCurrentDestination();
  return (
    <nav
      aria-label="Main"
      className="sticky bottom-0 z-10 border-t border-border bg-surface pr-[max(--spacing(0.5),env(safe-area-inset-right))] pb-[env(safe-area-inset-bottom)] pl-[max(--spacing(0.5),env(safe-area-inset-left))] desktop:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-[minmax(min-content,1fr)_auto_minmax(min-content,1fr)]">
        <div className="flex">
          <Item to={HOME} />
          <Item to={FRIENDS} />
        </div>

        <Link
          to={CREATE_EVENT.path}
          aria-label={CREATE_EVENT.label}
          aria-current={current === CREATE_EVENT ? 'page' : undefined}
          className={`${ITEM} min-w-17 text-primary-hover focus-visible:outline-none`}
        >
          <span className="-mt-9.25 mb-1.25 grid size-14 place-items-center rounded-full bg-primary text-on-primary shadow-raised ring-4 ring-surface outline-offset-2 outline-focus transition-colors group-hover:bg-primary-hover group-focus-visible:outline-3">
            <Icon name="plus" className="size-7" />
          </span>
          <Label>Create</Label>
        </Link>

        <div className="flex">
          <Item to={NOTIFICATIONS}>
            Notifi
            <wbr />
            cations
          </Item>
          <Item to={PROFILE} />
        </div>
      </div>
    </nav>
  );
}
