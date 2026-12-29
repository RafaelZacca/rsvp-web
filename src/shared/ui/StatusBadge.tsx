import { Icon, type IconName } from './Icon';

const STATUSES = {
  pending: {
    icon: 'clock',
    label: 'Pending',
    look: 'border-dashed bg-pending-soft text-pending',
  },
  accepted: { icon: 'check', label: 'Accepted', look: 'bg-accepted-soft text-accepted' },
  declined: { icon: 'x', label: 'Declined', look: 'bg-declined-soft text-declined' },
  maybe: { icon: 'circle-question-mark', label: 'Maybe', look: 'bg-maybe-soft text-maybe' },
  host: { icon: 'crown', label: 'Host', look: 'bg-host-soft text-host' },
} satisfies Record<string, { icon: IconName; label: string; look: string }>;

export type Status = keyof typeof STATUSES;

/** The answer to an invitation, or "Host" on an event the user created. */
export function StatusBadge({ status }: { status: Status }) {
  const { icon, label, look } = STATUSES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.25 rounded-full border border-current py-0.75 pr-2.5 pl-1.75 text-small leading-[1.3] font-semibold whitespace-nowrap ${look}`}
    >
      <Icon name={icon} className="size-4" />
      {label}
    </span>
  );
}
