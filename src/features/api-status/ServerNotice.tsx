import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { checkApi } from './checkApi';

const MESSAGES = {
  ok: '',
  unreachable: 'Can’t reach the server',
  stillUnreachable: 'Still can’t reach the server',
  reconnected: 'Connected again',
};

interface ServerNoticeProps {
  /** Called when a retry succeeds and the notice, which held the focus, goes away. */
  onReconnected: () => void;
}

/** Checks the API once, when the app loads, and shows a notice only if it can't be reached. */
export function ServerNotice({ onReconnected }: ServerNoticeProps) {
  const [status, setStatus] = useState<keyof typeof MESSAGES>('ok');
  const [trying, setTrying] = useState(false);
  const titleId = useId();
  const retryButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let active = true;
    void checkApi().then((reachable) => {
      if (active && !reachable) setStatus('unreachable');
    });
    return () => {
      active = false;
    };
  }, []);

  async function retry() {
    setTrying(true);
    const reachable = await checkApi();
    setTrying(false);
    setStatus(reachable ? 'reconnected' : 'stillUnreachable');
    // Someone who has moved on to another control keeps their place. Safari doesn't focus a
    // clicked button, so there the focus is still on the body.
    const focused = document.activeElement;
    if (reachable && (focused === retryButton.current || focused === document.body)) {
      onReconnected();
    }
  }

  return (
    <>
      {/* Always in the page: a live region added together with its text may not be announced. Empty
          during a retry, so that a second identical failure is announced again. */}
      <p role="status" className="sr-only">
        {trying ? '' : MESSAGES[status]}
      </p>
      {(status === 'unreachable' || status === 'stillUnreachable') && (
        <section
          aria-labelledby={titleId}
          className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-card border border-danger bg-danger-soft px-4 py-3.5"
        >
          <Icon name="wifi-off" className="size-6 text-danger" />
          <div className="min-w-0 flex-[1_1_12rem]">
            <p id={titleId} className="font-bold">
              {MESSAGES[status]}
            </p>
            <p className="text-small">Check your connection, or try again in a moment.</p>
          </div>
          <Button
            ref={retryButton}
            variant="secondary"
            loading={trying}
            onClick={() => void retry()}
            className="max-[30rem]:w-full"
          >
            {trying ? 'Trying again…' : 'Try again'}
          </Button>
        </section>
      )}
    </>
  );
}
