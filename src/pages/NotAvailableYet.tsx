import { EmptyState } from '@/shared/ui/EmptyState';
import type { IconName } from '@/shared/ui/Icon';

interface NotAvailableYetProps {
  title: string;
  icon: IconName;
  text: string;
}

/** The screen of a destination whose feature isn't built. */
export function NotAvailableYet({ title, icon, text }: NotAvailableYetProps) {
  return (
    <>
      <title>{`${title} · RSVP`}</title>
      <h1 tabIndex={-1} className="mb-5 text-title wrap-anywhere desktop:mb-6">
        {title}
      </h1>
      <EmptyState icon={icon} title="Not available yet" text={text} />
    </>
  );
}
