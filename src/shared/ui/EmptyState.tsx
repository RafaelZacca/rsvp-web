import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

interface EmptyStateProps {
  icon: IconName;
  title: string;
  text: string;
  action?: ReactNode;
  /** 1 when this is the screen's own title. */
  headingLevel?: 1 | 2 | 3;
}

export function EmptyState({ icon, title, text, action, headingLevel = 2 }: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div className="flex flex-col items-center gap-2 rounded-card bg-surface px-5 py-10 text-center shadow-card">
      <div aria-hidden="true" className="relative mb-3 h-21 w-26">
        <div className="absolute top-1 right-4.5 bottom-5 left-2 -rotate-12 rounded-card bg-accent" />
        <div className="absolute top-4.5 right-2 bottom-1.5 left-3.5 grid place-items-center rounded-card bg-primary-soft text-primary">
          <Icon name={icon} className="size-8" />
        </div>
      </div>
      <Heading tabIndex={headingLevel === 1 ? -1 : undefined} className="text-heading">
        {title}
      </Heading>
      <p className="max-w-lg text-text-muted">{text}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
