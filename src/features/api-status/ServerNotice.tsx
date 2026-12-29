import { useEffect, useRef, useState } from 'react';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { checkApi } from './checkApi';

const UNREACHABLE = 'Can’t reach the server';
const STILL_UNREACHABLE = 'Still can’t reach the server';

interface ServerNoticeProps {
  /** Called when a retry succeeds and the notice, which held the focus, goes away. */
  onReconnected: () => void;
}

/** Checks the API once, when the app loads, and shows a notice only if it can't be reached. */
export function ServerNotice({ onReconnected }: ServerNoticeProps) {
  const [problem, setProblem] = useState<string | null>(null);
  const [trying, setTrying] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const retryButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let active = true;
    void checkApi().then((reachable) => {
      if (!active || reachable) return;
      setProblem(UNREACHABLE);
      setAnnouncement(UNREACHABLE);
    });
    return () => {
      active = false;
    };
  }, []);

  async function retry() {
    setTrying(true);
    // Emptied first, so that a second identical failure is announced again.
    setAnnouncement('');
    const reachable = await checkApi();
    setTrying(false);
    setProblem(reachable ? null : STILL_UNREACHABLE);
    setAnnouncement(reachable ? 'Connected again' : STILL_UNREACHABLE);
    // Someone who has moved on to another control keeps their place. Safari doesn't focus a
    // clicked button, so there the focus is still on the body.
    const focused = document.activeElement;
    if (reachable && (focused === retryButton.current || focused === document.body)) {
      onReconnected();
    }
  }

  return (
    <>
      {/* Always in the page: a live region added together with its text may not be announced. */}
      <p role="status" className="sr-only">
        {announcement}
      </p>
      {problem && (
        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-card border border-danger bg-danger-soft px-4 py-3.5">
          <Icon name="wifi-off" className="size-6 text-danger" />
          <div className="min-w-0 flex-[1_1_12rem]">
            <p className="font-bold">{problem}</p>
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
        </div>
      )}
    </>
  );
}
