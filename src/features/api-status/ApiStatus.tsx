import { useEffect, useState } from 'react';
import { checkApi } from './checkApi';

type Status = 'checking' | 'reachable' | 'unreachable';

const LABELS: Record<Status, string> = {
  checking: 'Checking the API…',
  reachable: 'API reachable',
  unreachable: 'API unreachable',
};

const COLORS: Record<Status, string> = {
  checking: 'bg-slate-200 text-slate-800',
  reachable: 'bg-emerald-100 text-emerald-900',
  unreachable: 'bg-red-100 text-red-900',
};

export function ApiStatus() {
  const [status, setStatus] = useState<Status>('checking');

  useEffect(() => {
    let active = true;
    void checkApi().then((reachable) => {
      if (active) setStatus(reachable ? 'reachable' : 'unreachable');
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <p role="status" className={`rounded-full px-4 py-1 text-sm font-medium ${COLORS[status]}`}>
      {LABELS[status]}
    </p>
  );
}
