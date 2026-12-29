import type { ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';

interface CardBase {
  title: string;
  headingLevel?: 2 | 3;
  /** "accent" means the user hosts the event. Show the Host badge in the content with it. */
  tone?: 'primary' | 'accent';
  children: ReactNode;
}

// A link card is one link, so it can't hold other controls: its content is text and badges only.
type CardProps = CardBase &
  ({ to: LinkProps['to']; actions?: never } | { to?: never; actions?: ReactNode });

const TONES = {
  primary: 'bg-primary text-on-primary',
  accent: 'bg-accent text-on-accent',
};

/** With `to`, the whole card is one link named by its title. */
export function Card({
  title,
  headingLevel = 2,
  tone = 'primary',
  to,
  actions,
  children,
}: CardProps) {
  const Heading = `h${headingLevel}` as const;
  const isLink = to !== undefined;
  return (
    <article
      className={`relative flex flex-col rounded-card border border-border bg-surface shadow-card ${isLink ? 'transition-[border-color,box-shadow] hover:border-primary hover:shadow-raised' : ''}`}
    >
      {/* The pattern and the title share one grid cell. Neither the header nor the heading is
          positioned, because the link has to cover the card. The transparent border only shows in
          forced-colours mode, where the header would otherwise hide the card's edge. */}
      <div
        className={`-mx-px -mt-px grid rounded-t-card border border-transparent *:[grid-area:1/1] ${TONES[tone]}`}
      >
        <div
          aria-hidden="true"
          className="relative -m-px overflow-hidden rounded-t-card before:absolute before:top-4.5 before:right-3.5 before:h-11 before:w-16 before:-rotate-14 before:rounded-control before:bg-[rgb(0_0_0/0.12)] after:absolute after:-top-2 after:-right-3.5 after:h-11 after:w-16 after:rotate-18 after:rounded-control after:bg-[rgb(0_0_0/0.12)]"
        />
        <Heading className="px-4 py-2.75 text-subheading wrap-anywhere">
          {/* The link itself is as big as the card, so that the focus ring goes around the card and
              the browser scrolls all of it into view. */}
          {isLink && (
            <Link to={to} aria-label={title} className="absolute inset-0 z-1 rounded-card" />
          )}
          <span aria-hidden={isLink || undefined} className="relative">
            {title}
          </span>
        </Heading>
      </div>
      <div className="flex flex-1 flex-col items-start gap-2 px-4 pt-3.5 pb-4 wrap-anywhere">
        {children}
      </div>
      {actions && (
        <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3 *:flex-[1_1_7rem]">
          {actions}
        </div>
      )}
    </article>
  );
}
