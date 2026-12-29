import { ButtonLink } from '@/shared/ui/Button';
import { EmptyState } from '@/shared/ui/EmptyState';

export function NotFoundPage() {
  return (
    <>
      <title>Page not found · RSVP</title>
      <EmptyState
        icon="compass"
        headingLevel={1}
        title="Page not found"
        text="There’s nothing at this address. Check the link, or go back to Home."
        action={<ButtonLink to="/">Go to Home</ButtonLink>}
      />
    </>
  );
}
